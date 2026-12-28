import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { User } from '../interfaces/user';

const STORAGE_KEY = 'crud-users-demo';

// Dados fictícios
const INITIAL_USERS: User[] = [
  { firebaseId: '1', name: 'Ana Exemplo', email: 'ana@example.com', sector: 'Tecnologia', role: 'Desenvolvedora', healthPlan: 'Plano 500 Plus', dentalPlan: 'Plano Gold' },
  { firebaseId: '2', name: 'Bruno Exemplo', email: 'bruno@example.com', sector: 'Suporte', role: 'Analista de suporte', healthPlan: 'Plano 300 Enfermaria', dentalPlan: '' },
  { firebaseId: '3', name: 'Carla Exemplo', email: 'carla@example.com', sector: 'Financeiro', role: 'Analista financeira', healthPlan: '', dentalPlan: '' },
  { firebaseId: '4', name: 'Diego Exemplo', email: 'diego@example.com', sector: 'Recursos Humanos', role: 'Assistente de RH', healthPlan: 'Plano 400 Enfermaria', dentalPlan: 'Plano Basic' },
  { firebaseId: '5', name: 'Elisa Exemplo', email: 'elisa@example.com', sector: 'Tecnologia', role: 'Designer de produto', healthPlan: '', dentalPlan: 'Plano Plus' },
];

// Mesma interface do UsersService, mas guarda os dados só no navegador do visitante
@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private users$ = new BehaviorSubject<User[]>(this.load());

  getAllUsers(): Observable<any[]> {
    return this.users$.pipe(
      map(users => [...users].sort((a, b) => a.name.localeCompare(b.name))),
      delay(0) // responde depois da tela montada, como o Firebase
    );
  }

  async addUser(user: User) {
    const nextId = Math.max(0, ...this.users$.value.map(item => Number(item.firebaseId))) + 1;
    this.save([...this.users$.value, { ...user, firebaseId: nextId.toString() }]);
  }

  async update(userId: string, user: User) {
    this.save(this.users$.value.map(item => item.firebaseId === userId ? { ...item, ...user } : item));
  }

  async deleteUser(userId: string) {
    this.save(this.users$.value.filter(item => item.firebaseId !== userId));
  }

  private load(): User[] {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
      return Array.isArray(saved) ? saved : INITIAL_USERS;
    } catch {
      return INITIAL_USERS;
    }
  }

  private save(users: User[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch {
      // Sem acesso ao armazenamento, os dados duram até a página ser recarregada
    }
    this.users$.next(users);
  }
}
