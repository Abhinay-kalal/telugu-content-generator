export interface IBaseRepository<T> {
  findById(id: string): Promise<T | null>;
  findAll(filters?: Partial<T>): Promise<T[]>;
  create(data: Omit<T, 'id' | 'created_at'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<boolean>;
}

export interface IHistoryRepository<T> extends IBaseRepository<T> {
  findByUserId(userId: string): Promise<T[]>;
  findWithFilters(userId: string, filters: Record<string, any>): Promise<T[]>;
  deleteByUserId(userId: string): Promise<boolean>;
}

export interface ISavedRepository<T> extends IBaseRepository<T> {
  findByUserId(userId: string): Promise<T[]>;
  toggleSave(userId: string, historyId: string): Promise<boolean>;
}
