export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  color: 'primary' | 'secondary';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface MetadataItem {
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  parent?: string;
  children?: string[];
  content?: string;
}
