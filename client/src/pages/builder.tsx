import React, { useState, useEffect } from 'react';
import { initialConfig, ShopConfig, Product, TemplateId } from '@/lib/store';
import { generateSite, getSingleFileHtml } from '@/lib/generator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, Smartphone, Monitor, ShoppingBag, Download, Palette, LayoutTemplate, Check, Copy, Code } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function BuilderPage() {
  const [config, setConfig] = useState<ShopConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {
    const saved = localStorage.getItem('builder_config');
    if (saved) {
      try {
        setConfig(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved config");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('builder_config', JSON.stringify(config));
  }, [config]);

  const updateDetails = (key: keyof ShopConfig['details'], value: string) => {
    setConfig(prev => ({ ...prev, details: { ...prev.details, [key]: value } }));
  };

  const updateDesign = (key: keyof ShopConfig['design'], value: any) => {
    setConfig(prev => ({ ...prev, design: { ...prev.design, [key]: value } }));
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: "New Product",
      price: 0,
      unit: "kg",
      category: "Vegetables",
      inStock: true
    };
    setConfig(prev => ({ ...prev, products: [...prev.products, newProduct] }));
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setConfig(prev => ({
      ...prev,
      products: prev.products.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  };

  const deleteProduct = (id: string) => {
    setConfig(prev => ({
      ...prev,
      products: prev.products.filter(p => p.id !== id)
    }));
  };

  const templates: { id: TemplateId; name: string; description: string; color: string }[] = [
    { id: 'fresh', name: 'Fresh Market', description: 'Clean, trustworthy, green accents.', color: '#16a34a' },
    { id: 'urban', name: 'Urban Veg', description: 'Minimalist, rounded, modern.', color: '#2563eb' },
    { id: 'daily', name: 'Daily Needs', description: 'Dense grid, high contrast.', color: '#d97706' },
    { id: 'pure', name: 'Pure Local', description: 'Serif fonts, elegant feel.', color: '#000000' },
    { id: 'minimal', name: 'Simple Kirana', description: 'No shadows, stark borders.', color: '#4b5563' },
    { id: 'classic', name: 'Classic Shop', description: 'Bold headers, traditional.', color: '#dc2626' },
  ];

  const applyTemplate = (t: typeof templates[0]) => {
    let newDesign = { ...config.design };
    if (t.id === 'fresh') {
      newDesign = { ...newDesign, primaryColor: '#16a34a', secondaryColor: '#f0fdf4', borderRadius: 'medium', fontFamily: 'system', showShadows: true };
    } else if (t.id === 'urban') {
      newDesign = { ...newDesign, primaryColor: '#2563eb', secondaryColor: '#eff6ff', borderRadius: 'large', fontFamily: 'system', showShadows: false };
    } else if (t.id === 'daily') {
      newDesign = { ...newDesign, primaryColor: '#d97706', secondaryColor: '#fffbeb', borderRadius: 'small', fontFamily: 'system', showShadows: true };
    } else if (t.id === 'pure') {
      newDesign = { ...newDesign, primaryColor: '#1c1917', secondaryColor: '#f5f5f4', borderRadius: 'medium', fontFamily: 'serif', showShadows: false };
    } else if (t.id === 'minimal') {
      newDesign = { ...newDesign, primaryColor: '#4b5563', secondaryColor: '#f3f4f6', borderRadius: 'small', fontFamily: 'mono', showShadows: false };
    } else if (t.id === 'classic') {
      newDesign = { ...newDesign, primaryColor: '#dc2626', secondaryColor: '#fef2f2', borderRadius: 'medium', fontFamily: 'system', showShadows: true };
    }
    setConfig(prev => ({ ...prev, template: t.id, design: newDesign }));
  };

  const copyHtml = () => {
    const html = getSingleFileHtml(config);
    navigator.clipboard.writeText(html);
    toast({ title: "Copied!", description: "HTML code copied to clipboard." });
  };

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">
      <div className="w-[400px] flex flex-col border-r bg-background h-full shadow-xl z-10">
        <div className="p-4 border-b">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">G</div>
            <h1 className="font-display font-bold text-xl">GroceryBuilder</h1>
          </div>
          <p className="text-xs text-muted-foreground">Design your shop in minutes</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          <div className="px-4 pt-4">
            <TabsList className="w-full grid grid-cols-5">
              <TabsTrigger value="details" title="Details"><Smartphone className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="templates" title="Templates"><LayoutTemplate className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="products" title="Products"><ShoppingBag className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="design" title="Design"><Palette className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="export" title="Export"><Download className="w-4 h-4" /></TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              <TabsContent value="details" className="space-y-4 m-0">
                <div className="space-y-2"><h2 className="text-lg font-semibold tracking-tight">Shop Details</h2></div>
                <div className="grid gap-4">
                  <div className="space-y-2"><Label>Shop Name</Label><Input value={config.details.name} onChange={e => updateDetails('name', e.target.value)} /></div>
                  <div className="space-y-2"><Label>Tagline</Label><Input value={config.details.tagline} onChange={e => updateDetails('tagline', e.target.value)} /></div>
                  <div className="space-y-2"><Label>Address</Label><Textarea value={config.details.address} onChange={e => updateDetails('address', e.target.value)} /></div>
                  <div className="space-y-2"><Label>WhatsApp Number</Label><Input placeholder="+91 99999 99999" value={config.details.whatsapp} onChange={e => updateDetails('whatsapp', e.target.value)} /></div>
                  <div className="space-y-2"><Label>Currency Symbol</Label><Input className="w-20" value={config.details.currency} onChange={e => updateDetails('currency', e.target.value)} /></div>
                </div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-4 m-0">
                <div className="space-y-2"><h2 className="text-lg font-semibold tracking-tight">Templates</h2></div>
                <div className="grid grid-cols-1 gap-3">
                  {templates.map(t => (
                    <button key={t.id} onClick={() => applyTemplate(t)} className={cn("flex items-center justify-between p-3 rounded-lg border text-left transition-all hover:bg-muted", config.template === t.id ? "border-primary ring-1 ring-primary bg-primary/5" : "border-border")}>
                      <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-md shadow-sm" style={{ backgroundColor: t.color }}></div><div><div className="font-semibold text-sm">{t.name}</div><div className="text-xs text-muted-foreground">{t.description}</div></div></div>
                      {config.template === t.id && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="products" className="space-y-4 m-0">
                <div className="flex items-center justify-between"><div><h2 className="text-lg font-semibold tracking-tight">Products</h2></div><Button size="sm" onClick={addProduct}><Plus className="w-4 h-4 mr-2" /> Add</Button></div>
                <div className="space-y-3">
                  {config.products.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <CardContent className="p-3">
                        <div className="flex gap-2 mb-2"><Input value={product.name} onChange={e => updateProduct(product.id, { name: e.target.value })} className="h-8 text-sm font-medium" /><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive shrink-0" onClick={() => deleteProduct(product.id)}><Trash2 className="w-4 h-4" /></Button></div>
                        <div className="grid grid-cols-3 gap-2">
                          <Input type="number" value={product.price} onChange={e => updateProduct(product.id, { price: parseFloat(e.target.value) })} className="h-8 text-sm" />
                          <Input value={product.unit} onChange={e => updateProduct(product.id, { unit: e.target.value })} className="h-8 text-sm" />
                          <Input value={product.category} onChange={e => updateProduct(product.id, { category: e.target.value })} className="h-8 text-sm" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="design" className="space-y-6 m-0">
                <div className="space-y-2"><h2 className="text-lg font-semibold tracking-tight">Design</h2></div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Brand Color</Label>
                    <div className="flex gap-2 flex-wrap">
                      {['#16a34a', '#2563eb', '#dc2626', '#d97706', '#7c3aed', '#db2777', '#1c1917'].map(color => (
                        <button key={color} className={`w-8 h-8 rounded-full border-2 transition-all ${config.design.primaryColor === color ? 'border-foreground scale-110' : 'border-transparent'}`} style={{ backgroundColor: color }} onClick={() => updateDesign('primaryColor', color)} />
                      ))}
                      <Input type="color" value={config.design.primaryColor} onChange={e => updateDesign('primaryColor', e.target.value)} className="w-8 h-8 p-0 border-none rounded-full overflow-hidden" />
                    </div>
                  </div>
                  <div className="space-y-2"><Label>Radius</Label><div className="grid grid-cols-3 gap-2">{['small', 'medium', 'large'].map((r) => (<Button key={r} variant={config.design.borderRadius === r ? 'default' : 'outline'} size="sm" onClick={() => updateDesign('borderRadius', r)} className="capitalize">{r}</Button>))}</div></div>
                  <div className="space-y-2"><Label>Font</Label><div className="grid grid-cols-3 gap-2">{['system', 'serif', 'mono'].map((f) => (<Button key={f} variant={config.design.fontFamily === f ? 'default' : 'outline'} size="sm" onClick={() => updateDesign('fontFamily', f)} className="capitalize">{f}</Button>))}</div></div>
                  <div className="flex items-center justify-between"><Label>Shadows</Label><Switch checked={config.design.showShadows} onCheckedChange={c => updateDesign('showShadows', c)} /></div>
                </div>
              </TabsContent>

              <TabsContent value="export" className="space-y-4 m-0">
                <div className="space-y-2"><h2 className="text-lg font-semibold tracking-tight">Export</h2></div>
                <Card className="bg-primary/5 border-primary/20"><CardContent className="p-4 space-y-4">
                  <Button className="w-full" onClick={() => generateSite(config)}><Download className="w-4 h-4 mr-2" /> Download HTML File</Button>
                  <Button variant="outline" className="w-full" onClick={copyHtml}><Copy className="w-4 h-4 mr-2" /> Copy HTML Code</Button>
                </CardContent></Card>
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden bg-gray-100">
        <div className="h-14 border-b bg-white flex items-center justify-between px-6">
          <span className="text-sm font-medium text-muted-foreground flex items-center gap-2"><Monitor className="w-4 h-4" /> Live Preview</span>
        </div>
        
        <div className="flex-1 overflow-hidden relative flex items-center justify-center p-8 bg-dot-pattern">
           <div className="relative w-[375px] h-[800px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-gray-900 overflow-hidden flex flex-col ring-8 ring-gray-900/10">
              <style>{`
                .preview-root {
                  --primary: ${config.design.primaryColor};
                  --secondary: ${config.design.secondaryColor};
                  --radius: ${config.design.borderRadius === 'small' ? '4px' : config.design.borderRadius === 'medium' ? '8px' : '16px'};
                  --shadow: ${config.design.showShadows ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'};
                  --font-main: ${config.design.fontFamily === 'serif' ? 'Georgia, serif' : config.design.fontFamily === 'mono' ? 'monospace' : 'system-ui, sans-serif'};
                  font-family: var(--font-main);
                }
                .template-fresh .hero-bg { background: var(--secondary); }
                .template-urban .product-card { border: none; background: #f9fafb; }
                .template-daily .product-card { border: 1px solid #000; box-shadow: 4px 4px 0px 0px #000; }
                .template-pure { text-align: center; }
                .template-pure .product-card { border: none; box-shadow: none; border-bottom: 1px solid #e5e5e5; border-radius: 0; }
                .template-classic .header-bg { background: var(--primary); color: white; }
              `}</style>
              
              <div className={`preview-root flex-1 overflow-y-auto bg-white pb-20 scrollbar-hide template-${config.template}`}>
                <div className="sticky top-0 bg-white p-4 border-b z-10 flex items-center justify-between header-bg transition-colors">
                  <h1 className={cn("text-lg font-bold", config.template === 'classic' && "text-white")}>{config.details.name}</h1>
                  <ShoppingBag className={cn("w-5 h-5", config.template === 'classic' && "text-white")} />
                </div>
                <div className="p-4">
                   <div className="hero-bg rounded-[var(--radius)] p-6 text-center mb-6 relative overflow-hidden transition-all">
                      <div className="relative z-10">
                        <h2 className="font-bold text-lg mb-1">{config.details.tagline}</h2>
                        <p className="text-xs opacity-70">{config.details.address}</p>
                      </div>
                   </div>
                   <input disabled placeholder="Search products..." className="w-full p-3 border rounded-[var(--radius)] text-sm text-gray-400 mb-6 bg-white shadow-sm" />
                   <div className="grid grid-cols-2 gap-3">
                      {config.products.filter(p => p.inStock).map(product => (
                        <div key={product.id} className="product-card bg-white p-3 rounded-[var(--radius)] border shadow-[var(--shadow)] flex flex-col transition-all">
                           <div className="font-semibold text-sm line-clamp-1">{product.name}</div>
                           <div className="text-xs text-gray-500 mb-2">{product.unit}</div>
                           <div className="mt-auto flex items-center justify-between">
                              <span className="font-bold text-[var(--primary)]">{config.details.currency}{product.price}</span>
                              <button className="add-btn bg-[var(--secondary)] text-[var(--primary)] p-1.5 rounded-[var(--radius)] text-xs font-bold transition-all">ADD</button>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[var(--primary)] text-white p-3 rounded-[var(--radius)] shadow-lg flex justify-between items-center preview-root">
                 <div className="flex flex-col"><span className="font-bold text-sm">2 items</span><span className="text-[10px] opacity-80">View Cart</span></div>
                 <span className="font-bold">{config.details.currency}120</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
