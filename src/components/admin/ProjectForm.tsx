import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Project } from '@/hooks/useProjects';
import { Upload, X, Loader2 } from 'lucide-react';

interface ProjectFormProps {
  project?: Project | null;
  onSubmit: (data: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
  onCancel: () => void;
  onUploadImage: (file: File) => Promise<string | null>;
  isLoading?: boolean;
}

const categories = [
  'Logo Design',
  'Graphic Design',
  'Color Grading',
  'Animation',
  'Web Development',
  'Livestream',
  'Media Production',
  'IT Solutions',
];

const ProjectForm = ({ project, onSubmit, onCancel, onUploadImage, isLoading }: ProjectFormProps) => {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    category: project?.category || '',
    image_url: project?.image_url || '',
    project_link: project?.project_link || '',
    client_name: project?.client_name || '',
    tools_used: project?.tools_used?.join(', ') || '',
    results: project?.results || '',
    featured: project?.featured || false,
  });
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const url = await onUploadImage(file);
    if (url) {
      setFormData(prev => ({ ...prev, image_url: url }));
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      title: formData.title,
      description: formData.description || null,
      category: formData.category,
      image_url: formData.image_url || null,
      project_link: formData.project_link || null,
      client_name: formData.client_name || null,
      tools_used: formData.tools_used ? formData.tools_used.split(',').map(t => t.trim()) : null,
      results: formData.results || null,
      featured: formData.featured,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Project Title *</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Enter project title"
            required
            className="bg-background/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
          >
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Describe the project..."
          rows={4}
          className="bg-background/50"
        />
      </div>

      <div className="space-y-2">
        <Label>Project Image</Label>
        <div className="flex items-center gap-4">
          {formData.image_url && (
            <div className="relative w-32 h-20 rounded-lg overflow-hidden">
              <img
                src={formData.image_url}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                className="absolute top-1 right-1 p-1 bg-destructive rounded-full text-destructive-foreground"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
          <label className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg cursor-pointer transition-colors">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="client_name">Client Name</Label>
          <Input
            id="client_name"
            value={formData.client_name}
            onChange={(e) => setFormData(prev => ({ ...prev, client_name: e.target.value }))}
            placeholder="Client or company name"
            className="bg-background/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="project_link">Project Link</Label>
          <Input
            id="project_link"
            value={formData.project_link}
            onChange={(e) => setFormData(prev => ({ ...prev, project_link: e.target.value }))}
            placeholder="https://..."
            className="bg-background/50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tools_used">Tools Used</Label>
        <Input
          id="tools_used"
          value={formData.tools_used}
          onChange={(e) => setFormData(prev => ({ ...prev, tools_used: e.target.value }))}
          placeholder="Photoshop, Premiere Pro, After Effects (comma separated)"
          className="bg-background/50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="results">Results / Outcomes</Label>
        <Textarea
          id="results"
          value={formData.results}
          onChange={(e) => setFormData(prev => ({ ...prev, results: e.target.value }))}
          placeholder="What was achieved with this project..."
          rows={3}
          className="bg-background/50"
        />
      </div>

      <div className="flex items-center gap-3">
        <Switch
          id="featured"
          checked={formData.featured}
          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
        />
        <Label htmlFor="featured" className="cursor-pointer">Featured Project</Label>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading || !formData.title || !formData.category}>
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : project ? 'Update Project' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
};

export default ProjectForm;
