import React, { useState, useEffect } from 'react';
import { initialConfig, ShopConfig, Product, TemplateId } from '@/lib/store';
import { generateSite } from '@/lib/generator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, Smartphone, Monitor, ShoppingBag, Download, Palette, LayoutTemplate, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    
    // Preset logic for templates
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

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">
      {/* Sidebar Controls */}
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
              <TabsTrigger value="details"><Smartphone className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="templates"><LayoutTemplate className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="products"><ShoppingBag className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="design"><Palette className="w-4 h-4" /></TabsTrigger>
              <TabsTrigger value="export"><Download className="w-4 h-4" /></TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              
              <TabsContent value="details" className="space-y-4 m-0">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold tracking-tight">Shop Details</h2>
                  <p className="text-sm text-muted-foreground">Basic info displayed on your site.</p>
                </div>
                
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label>Shop Name</Label>
                    <Input value={config.details.name} onChange={e => updateDetails('name', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Tagline</Label>
                    <Input value={config.details.tagline} onChange={e => updateDetails('tagline', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Address</Label>
                    <Textarea value={config.details.address} onChange={e => updateDetails('address', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>WhatsApp Number</Label>
                    <Input placeholder="+91 99999 99999" value={config.details.whatsapp} onChange={e => updateDetails('whatsapp', e.target.value)} />
                    <p className="text-[10px] text-muted-foreground">Orders will be sent here.</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Currency Symbol</Label>
                    <Input className="w-20" value={config.details.currency} onChange={e => updateDetails('currency', e.target.value)} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-4 m-0">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold tracking-tight">Choose Template</h2>
                  <p className="text-sm text-muted-foreground">Start with a professional layout.</p>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {templates.map(t => (
                    <button
                      key={t.id}
                      onClick={() => applyTemplate(t)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border text-left transition-all hover:bg-muted",
                        config.template === t.id ? "border-primary ring-1 ring-primary bg-primary/5" : "border-border"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md shadow-sm" style={{ backgroundColor: t.color }}></div>
                        <div>
                          <div className="font-semibold text-sm">{t.name}</div>
                          <div className="text-xs text-muted-foreground">{t.description}</div>
                        </div>
                      </div>
                      {config.template === t.id && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="products" className="space-y-4 m-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold tracking-tight">Products</h2>
                    <p className="text-sm text-muted-foreground">Manage your inventory.</p>
                  </div>
                  <Button size="sm" onClick={addProduct}><Plus className="w-4 h-4 mr-2" /> Add</Button>
                </div>

                <div className="space-y-3">
                  {config.products.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                      <CardContent className="p-3">
                        <div className="flex gap-2 mb-2">
                          <Input 
                            value={product.name} 
                            onChange={e => updateProduct(product.id, { name: e.target.value })}
                            className="h-8 text-sm font-medium"
                            placeholder="Product Name"
                          />
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive shrink-0" onClick={() => deleteProduct(product.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <Input 
                            type="number" 
                            value={product.price} 
                            onChange={e => updateProduct(product.id, { price: parseFloat(e.target.value) })}
                            className="h-8 text-sm"
                            placeholder="Price"
                          />
                          <Input 
                            value={product.unit} 
                            onChange={e => updateProduct(product.id, { unit: e.target.value })}
                            className="h-8 text-sm"
                            placeholder="Unit"
                          />
                          <Input 
                            value={product.category} 
                            onChange={e => updateProduct(product.id, { category: e.target.value })}
                            className="h-8 text-sm"
                            placeholder="Category"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="design" className="space-y-6 m-0">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold tracking-tight">Design & Style</h2>
                  <p className="text-sm text-muted-foreground">Customize the look and feel.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Brand Color</Label>
                    <div className="flex gap-2 flex-wrap">
                      {['#16a34a', '#2563eb', '#dc2626', '#d97706', '#7c3aed', '#db2777', '#1c1917'].map(color => (
                        <button
                          key={color}
                          className={`w-8 h-8 rounded-full border-2 transition-all ${config.design.primaryColor === color ? 'border-foreground scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: color }}
                          onClick={() => updateDesign('primaryColor', color)}
                        />
                      ))}
                      <Input 
                        type="color" 
                        value={config.design.primaryColor}
                        onChange={e => updateDesign('primaryColor', e.target.value)}
                        className="w-8 h-8 p-0 border-none rounded-full overflow-hidden"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Secondary Color</Label>
                    <Input 
                        type="color" 
                        value={config.design.secondaryColor}
                        onChange={e => updateDesign('secondaryColor', e.target.value)}
                        className="w-full h-8"
                      />
                  </div>

                  <div className="space-y-2">
                    <Label>Border Radius</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {['small', 'medium', 'large'].map((r) => (
                        <Button
                          key={r}
                          variant={config.design.borderRadius === r ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => updateDesign('borderRadius', r)}
                          className="capitalize"
                        >
                          {r}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Font Style</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'system', label: 'Clean' },
                        { id: 'serif', label: 'Elegant' },
                        { id: 'mono', label: 'Tech' },
                      ].map((f) => (
                        <Button
                          key={f.id}
                          variant={config.design.fontFamily === f.id ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => updateDesign('fontFamily', f.id)}
                        >
                          {f.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Enable Shadows</Label>
                    <Switch 
                      checked={config.design.showShadows}
                      onCheckedChange={c => updateDesign('showShadows', c)}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="export" className="space-y-4 m-0">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold tracking-tight">Export Website</h2>
                  <p className="text-sm text-muted-foreground">Download your site and publish it anywhere.</p>
                </div>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-full text-primary">
                        <Download className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Ready to download</h3>
                        <p className="text-xs text-muted-foreground">Includes HTML, CSS, and JS</p>
                      </div>
                    </div>
                    <Button className="w-full" onClick={() => generateSite(config)}>
                      Download ZIP Package
                    </Button>
                  </CardContent>
                </Card>

                <div className="space-y-2 pt-4">
                  <h3 className="font-medium text-sm">Deployment Guide</h3>
                  <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4">
                    <li>Download the ZIP file</li>
                    <li>Extract the contents</li>
                    <li>Upload to GitHub Pages, Netlify, or any hosting provider</li>
                    <li>Or just send the folder to someone!</li>
                  </ul>
                </div>
              </TabsContent>

            </div>
          </ScrollArea>
        </Tabs>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-gray-100">
        <div className="h-14 border-b bg-white flex items-center justify-between px-6">
          <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <Monitor className="w-4 h-4" /> Live Preview
          </span>
          <div className="flex items-center gap-2">
             {/* View toggles could go here */}
          </div>
        </div>
        
        <div className="flex-1 overflow-hidden relative flex items-center justify-center p-8 bg-dot-pattern">
           {/* Phone Frame */}
           <div className="relative w-[375px] h-[800px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-gray-900 overflow-hidden flex flex-col ring-8 ring-gray-900/10">
              {/* Dynamic Style Injection for Preview */}
              <style>{`
                .preview-root {
                  --primary: ${config.design.primaryColor};
                  --secondary: ${config.design.secondaryColor};
                  --radius: ${config.design.borderRadius === 'small' ? '4px' : config.design.borderRadius === 'medium' ? '8px' : '16px'};
                  --shadow: ${config.design.showShadows ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'};
                  --font-main: ${config.design.fontFamily === 'serif' ? 'Georgia, serif' : config.design.fontFamily === 'mono' ? 'monospace' : 'system-ui, sans-serif'};
                  font-family: var(--font-main);
                }
                
                /* Template Specific Overrides */
                .template-fresh .hero-bg { background: var(--secondary); }
                
                .template-urban .product-card { border: none; background: #f9fafb; }
                .template-urban .add-btn { border-radius: 99px; }
                
                .template-daily .product-card { border: 1px solid #000; box-shadow: 4px 4px 0px 0px #000; }
                
                .template-pure { text-align: center; }
                .template-pure .product-card { border: none; box-shadow: none; border-bottom: 1px solid #e5e5e5; border-radius: 0; }
                
                .template-minimal .product-card { border: 1px solid #e5e5e5; box-shadow: none; }
                
                .template-classic .header-bg { background: var(--primary); color: white; }
              `}</style>
              
              <div className={`preview-root flex-1 overflow-y-auto bg-white pb-20 scrollbar-hide template-${config.template}`}>
                {/* Header */}
                <div className="sticky top-0 bg-white p-4 border-b z-10 flex items-center justify-between header-bg transition-colors duration-300">
                  <h1 className={`text-lg font-bold ${config.template === 'classic' ? 'text-white' : 'text-[var(--primary)]'}`}>{config.details.name}</h1>
                  <ShoppingBag className={`w-5 h-5 ${config.template === 'classic' ? 'text-white' : 'text-[var(--primary)]'}`} />
                </div>

                {/* Hero */}
                <div className="p-4">
                   <div className="hero-bg rounded-[var(--radius)] p-6 text-center mb-6 transition-colors duration-300 relative overflow-hidden">
                      {/* Optional hero image based on template */}
                      {config.template === 'fresh' && <img src="/images/template-fresh-hero.png" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
                      {config.template === 'urban' && <img src="/images/template-urban-hero.png" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
                      {config.template === 'daily' && <img src="/images/template-pantry-hero.png" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
                      
                      <div className="relative z-10">
                        <h2 className="font-bold text-lg mb-1">{config.details.tagline || "Welcome!"}</h2>
                        <p className="text-xs opacity-70">{config.details.address}</p>
                      </div>
                   </div>
                   
                   {/* Search Placeholder */}
                   <div className="w-full p-3 border rounded-[var(--radius)] text-sm text-gray-400 mb-6 bg-white shadow-sm">
                      Search products...
                   </div>

                   {/* Products Grid */}
                   <div className="grid grid-cols-2 gap-3">
                      {config.products.filter(p => p.inStock).map(product => (
                        <div key={product.id} className="product-card bg-white p-3 rounded-[var(--radius)] border shadow-[var(--shadow)] flex flex-col transition-all duration-300">
                           <div className="font-semibold text-sm line-clamp-1">{product.name}</div>
                           <div className="text-xs text-gray-500 mb-2">{product.unit}</div>
                           <div className="mt-auto flex items-center justify-between">
                              <span className="font-bold text-[var(--primary)]">{config.details.currency}{product.price}</span>
                              <button className="add-btn bg-[var(--secondary)] text-[var(--primary)] p-1.5 rounded-[var(--radius)] text-xs font-bold hover:bg-[var(--primary)] hover:text-white transition-colors">
                                ADD
                              </button>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Sticky Cart Bar (Preview) */}
              <div className="absolute bottom-4 left-4 right-4 bg-[var(--primary)] text-white p-3 rounded-[var(--radius)] shadow-lg flex justify-between items-center cursor-pointer preview-root transition-colors duration-300">
                 <div className="flex flex-col">
                    <span className="font-bold text-sm">2 items</span>
                    <span className="text-[10px] opacity-80">View Cart</span>
                 </div>
                 <span className="font-bold">{config.details.currency}120</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
