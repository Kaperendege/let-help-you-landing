import { useState } from "react";
import { Product, Category } from "@/types/inventory";
import { inventoryService } from "@/lib/inventory-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Settings2, Save, X, Plus, Package } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface InventoryManagerProps {
  products: Product[];
  onUpdate: () => void;
}

export function InventoryManager({ products, onUpdate }: InventoryManagerProps) {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({});

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      sku: product.sku,
      colors: [...product.colors],
      sizes: [...product.sizes],
    });
  };

  const startAdd = () => {
    setIsAddingProduct(true);
    setFormData({
      name: "",
      price: "",
      image: "",
      category: "men",
      description: "",
      sku: "",
      colors: [],
      sizes: [],
      images: []
    });
  };

  const handleSaveEdit = () => {
    if (editingProduct && formData.sku) {
      inventoryService.updateProduct(editingProduct.id, {
        sku: formData.sku,
        colors: formData.colors,
        sizes: formData.sizes,
      });
      toast.success("Inventory updated successfully");
      onUpdate();
      setEditingProduct(null);
    }
  };

  const handleSaveAdd = () => {
    if (formData.name && formData.price && formData.sku && formData.category) {
      inventoryService.addProduct(formData as Omit<Product, 'id'>);
      toast.success("Product added successfully");
      onUpdate();
      setIsAddingProduct(false);
      setFormData({});
    } else {
      toast.error("Please fill in all required fields");
    }
  };

  const addTag = (field: 'colors' | 'sizes' | 'images', value: string) => {
    if (!value.trim()) return;
    const current = (formData[field] as string[]) || [];
    if (!current.includes(value)) {
      setFormData({ ...formData, [field]: [...current, value] });
    }
  };

  const removeTag = (field: 'colors' | 'sizes' | 'images', value: string) => {
    const current = (formData[field] as string[]) || [];
    setFormData({ ...formData, [field]: current.filter(v => v !== value) });
  };

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" className="fixed bottom-24 right-8 z-50 rounded-full w-14 h-14 shadow-2xl bg-zinc-900 text-white border-none hover:bg-primary transition-all p-0">
            <Settings2 className="w-6 h-6" />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader className="flex flex-row items-center justify-between">
            <DialogTitle className="text-2xl font-black uppercase tracking-tight">Inventory Management</DialogTitle>
            <Button onClick={startAdd} className="bg-zinc-900 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogHeader>
          
          <div className="grid grid-cols-1 gap-6 py-4">
            {products.map(product => (
              <div key={product.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="flex items-center gap-4">
                  <img src={product.image} className="w-12 h-12 object-contain bg-zinc-100 rounded-md" alt="" />
                  <div>
                    <h4 className="font-bold text-sm uppercase">{product.name}</h4>
                    <p className="text-[10px] text-zinc-500 font-mono">SKU: {product.sku}</p>
                    <Badge variant="outline" className="text-[9px] h-4 uppercase">{product.category}</Badge>
                  </div>
                </div>
                <Button onClick={() => startEdit(product)} size="sm" variant="secondary">Edit Inventory</Button>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black uppercase tracking-tight">Edit {editingProduct.name}</h3>
              <Button variant="ghost" size="icon" onClick={() => setEditingProduct(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="sku">SKU Code</Label>
                <Input 
                  id="sku" 
                  value={formData.sku || ""} 
                  onChange={(e) => setFormData({...formData, sku: e.target.value})}
                  placeholder="e.g. KQ-M-HP-001"
                />
              </div>

              <div className="space-y-2">
                <Label>Colors</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.colors?.map(color => (
                    <Badge key={color} variant="secondary" className="gap-1 pr-1">
                      {color}
                      <button onClick={() => removeTag('colors', color)}><X className="w-3 h-3" /></button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add color..." 
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        addTag('colors', e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Sizes</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.sizes?.map(size => (
                    <Badge key={size} variant="secondary" className="gap-1 pr-1">
                      {size}
                      <button onClick={() => removeTag('sizes', size)}><X className="w-3 h-3" /></button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add size..." 
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        addTag('sizes', e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button className="w-full bg-zinc-900 text-white" onClick={handleSaveEdit}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddingProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black uppercase tracking-tight">Add New Product</h3>
              <Button variant="ghost" size="icon" onClick={() => setIsAddingProduct(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Product Name*</Label>
                  <Input value={formData.name || ""} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. SculptFlex Set" />
                </div>

                <div className="space-y-2">
                  <Label>Price*</Label>
                  <Input value={formData.price || ""} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="e.g. KES 3,250" />
                </div>

                <div className="space-y-2">
                  <Label>SKU*</Label>
                  <Input value={formData.sku || ""} onChange={(e) => setFormData({...formData, sku: e.target.value})} placeholder="e.g. KQ-C-SF-022" />
                </div>

                <div className="space-y-2">
                  <Label>Category*</Label>
                  <Select onValueChange={(v) => setFormData({...formData, category: v as Category})} defaultValue="men">
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="men">Men</SelectItem>
                      <SelectItem value="women">Women</SelectItem>
                      <SelectItem value="children">Children</SelectItem>
                      <SelectItem value="unisex">Unisex</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea value={formData.description || ""} onChange={(e) => setFormData({...formData, description: e.target.value})} placeholder="Product description..." />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Main Image URL*</Label>
                  <Input value={formData.image || ""} onChange={(e) => setFormData({...formData, image: e.target.value})} placeholder="https://..." />
                </div>

                <div className="space-y-2">
                  <Label>Colors</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.colors?.map(color => (
                      <Badge key={color} variant="secondary" className="gap-1 pr-1">
                        {color}
                        <button onClick={() => removeTag('colors', color)}><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                  <Input placeholder="Add color and press Enter" onKeyDown={(e) => { if (e.key === 'Enter') { addTag('colors', e.currentTarget.value); e.currentTarget.value = ''; } }} />
                </div>

                <div className="space-y-2">
                  <Label>Sizes</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.sizes?.map(size => (
                      <Badge key={size} variant="secondary" className="gap-1 pr-1">
                        {size}
                        <button onClick={() => removeTag('sizes', size)}><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                  <Input placeholder="Add size and press Enter" onKeyDown={(e) => { if (e.key === 'Enter') { addTag('sizes', e.currentTarget.value); e.currentTarget.value = ''; } }} />
                </div>

                <div className="space-y-2">
                  <Label>Additional Image URLs</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.images?.map(img => (
                      <Badge key={img} variant="secondary" className="gap-1 pr-1 max-w-full">
                        <span className="truncate">{img}</span>
                        <button onClick={() => removeTag('images', img)}><X className="w-3 h-3" /></button>
                      </Badge>
                    ))}
                  </div>
                  <Input placeholder="Add image URL and press Enter" onKeyDown={(e) => { if (e.key === 'Enter') { addTag('images', e.currentTarget.value); e.currentTarget.value = ''; } }} />
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t">
              <Button className="w-full bg-zinc-900 text-white" onClick={handleSaveAdd}>
                <Package className="w-4 h-4 mr-2" />
                Add Product to Inventory
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}