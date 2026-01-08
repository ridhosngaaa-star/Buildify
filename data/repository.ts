
import { Project, ProjectStatus, User, UserRole, ChatMessage } from '../types';

class FakeBackendRepository {
  private static instance: FakeBackendRepository;
  private projects: Project[] = [];
  private users: User[] = [];
  private readonly PROJECTS_KEY = 'buildify_projects_v2';
  private readonly USERS_KEY = 'buildify_users_v1';
  private readonly EVENT_NAME = 'buildify_data_changed';

  private constructor() {
    this.loadFromStorage();
  }

  public static getInstance(): FakeBackendRepository {
    if (!FakeBackendRepository.instance) {
      FakeBackendRepository.instance = new FakeBackendRepository();
    }
    return FakeBackendRepository.instance;
  }

  private loadFromStorage() {
    const savedProjects = localStorage.getItem(this.PROJECTS_KEY);
    const savedUsers = localStorage.getItem(this.USERS_KEY);
    
    if (savedProjects) {
      try { this.projects = JSON.parse(savedProjects); } catch (e) { this.projects = []; }
    }
    if (savedUsers) {
      try { this.users = JSON.parse(savedUsers); } catch (e) { this.users = []; }
    }
  }

  private saveToStorage() {
    localStorage.setItem(this.PROJECTS_KEY, JSON.stringify(this.projects));
    localStorage.setItem(this.USERS_KEY, JSON.stringify(this.users));
    window.dispatchEvent(new CustomEvent(this.EVENT_NAME));
  }

  public register(email: string, name: string, password: string, role: UserRole): { success: boolean, user?: User, error?: string } {
    const existingUser = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) return { success: false, error: 'Email sudah terdaftar.' };
    const newUser: User = {
      id: `USR-${Date.now()}`,
      name, email: email.toLowerCase(), password, role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
    };
    this.users.push(newUser);
    this.saveToStorage();
    return { success: true, user: newUser };
  }

  public login(email: string, password: string): { success: boolean, user?: User, error?: string } {
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== password) return { success: false, error: 'Email/Password salah.' };
    return { success: true, user };
  }

  public getOpenProjects(): Project[] {
    return this.projects.filter(p => p.status === ProjectStatus.OPEN);
  }

  public getProjectsByClient(clientName: string): Project[] {
    return this.projects.filter(p => p.clientName === clientName);
  }

  public getProjectsByArchitect(architectName: string): Project[] {
    return this.projects.filter(p => p.architectName === architectName);
  }

  public getProjectById(postId: string): Project | undefined {
    return this.projects.find(p => p.postId === postId);
  }

  public addProject(project: Project) {
    this.projects.unshift({ ...project, messages: [] });
    this.saveToStorage();
  }

  public claimProject(postId: string, architectName: string) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      this.projects[index].status = ProjectStatus.IN_PROGRESS;
      this.projects[index].architectName = architectName;
      if (!this.projects[index].messages) this.projects[index].messages = [];
      this.projects[index].messages?.push({
        id: `MSG-${Date.now()}`,
        sender: 'Sistem Buildify',
        role: UserRole.ARCHITECT,
        text: `Arsitek ${architectName} telah menerima proyek ini. Silakan diskusikan harga total sebelum arsitek mengirimkan desain.`,
        timestamp: new Date().toISOString()
      });
      this.saveToStorage();
    }
  }

  public setAgreedPrice(postId: string, price: number) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      const adminFee = price * 0.02; 
      this.projects[index].agreedPrice = price;
      this.projects[index].adminFee = adminFee;
      
      this.addMessage(postId, 'Sistem Buildify', UserRole.ARCHITECT, `Harga kesepakatan ditetapkan: Rp ${price.toLocaleString('id-ID')}. (Admin Fee 2%: Rp ${adminFee.toLocaleString('id-ID')}). Arsitek akan segera mengirimkan hasil desain.`);
      this.saveToStorage();
    }
  }

  public submitFinalDesign(postId: string, designUrl: string) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      this.projects[index].finalDesignUrl = designUrl;
      this.addMessage(postId, 'Sistem Buildify', UserRole.ARCHITECT, "Arsitek telah mengirimkan HASIL DESAIN FINAL. Klien silakan periksa desain dan lanjut ke pembayaran untuk menyelesaikan proyek.");
      this.saveToStorage();
    }
  }

  public markAsPaid(postId: string) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      this.projects[index].isPaid = true;
      this.addMessage(postId, 'Sistem Buildify', UserRole.CUSTOMER, "Pembayaran LUNAS. Terima kasih! Klien sekarang dapat memberikan ulasan dan menutup proyek.");
      this.saveToStorage();
    }
  }

  public completeProjectWithReview(postId: string, rating: number, review: string) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      this.projects[index].status = ProjectStatus.DONE;
      this.projects[index].rating = rating;
      this.projects[index].review = review;
      this.saveToStorage();
    }
  }

  public addMessage(postId: string, sender: string, role: UserRole, text: string) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      if (!this.projects[index].messages) this.projects[index].messages = [];
      this.projects[index].messages!.push({
        id: `MSG-${Date.now()}`,
        sender,
        role,
        text,
        timestamp: new Date().toISOString()
      });
      this.saveToStorage();
    }
  }

  public updateStatus(postId: string, status: ProjectStatus) {
    const index = this.projects.findIndex(p => p.postId === postId);
    if (index !== -1) {
      this.projects[index].status = status;
      this.saveToStorage();
    }
  }

  public subscribe(callback: () => void) {
    window.addEventListener(this.EVENT_NAME, callback);
    return () => window.removeEventListener(this.EVENT_NAME, callback);
  }
}

export const repository = FakeBackendRepository.getInstance();
