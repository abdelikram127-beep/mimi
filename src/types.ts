export type LinkCategory = 'skin' | 'body' | 'food';
export type RecipeCategory = 'hair' | 'face' | 'body';
export type RoutineType = 'morning' | 'evening' | 'night';
export type RoutineSubCategory = 'quran' | 'azkar' | 'prayer' | 'custom';
export type TaskPriority = 'high' | 'medium' | 'low';

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  category: LinkCategory;
  platform: 'youtube' | 'tiktok' | 'other';
  addedAt: string;
}

export interface RecipeItem {
  id: string;
  title: string;
  ingredients: string; // Stored as text block with newlines or list
  steps: string;       // Stored as text block with newlines or list
  category: RecipeCategory;
  notes?: string;
  addedAt: string;
}

export interface RoutineItem {
  id: string;
  type: RoutineType;
  category: RoutineSubCategory;
  text: string;
  isCompleted: boolean;
  streakCount: number;
}

export interface ShoppingItem {
  id: string;
  title: string;
  isCompleted: boolean;
  category: string; // e.g. 'general' | 'cosmetics' | 'grocery'
  addedAt: string;
}

export interface TaskItem {
  id: string;
  title: string;
  priority: TaskPriority;
  isCompleted: boolean;
  addedAt: string;
}

export interface IdeaItem {
  id: string;
  title: string;
  content: string;
  category: string;
  addedAt: string;
}

// Full app state
export interface AppAppState {
  links: LinkItem[];
  recipes: RecipeItem[];
  routines: RoutineItem[];
  shopping: ShoppingItem[];
  tasks: TaskItem[];
  ideas: IdeaItem[];
}

// Classifier response structure
export interface ClassifiedPayload {
  links: Omit<LinkItem, 'id' | 'addedAt'>[];
  recipes: Omit<RecipeItem, 'id' | 'addedAt'>[];
  routines: Omit<RoutineItem, 'id' | 'isCompleted' | 'streakCount'>[];
  shopping: Omit<ShoppingItem, 'id' | 'isCompleted' | 'addedAt'>[];
  tasks: Omit<TaskItem, 'id' | 'isCompleted' | 'addedAt'>[];
  ideas: Omit<IdeaItem, 'id' | 'addedAt'>[];
}
