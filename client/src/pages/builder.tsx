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
import { Plus, Trash2, Smartphone, Monitor, ShoppingBag, Download, Palette, LayoutTemplate, Check, Copy } from 'lucide-react';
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

  const handlePreviewClick = (tab: string) => {
    setActiveTab(tab);
    toast({
      title: "Editing Mode",
      description: `Switching to ${tab} settings...`,
      duration: 2000,
    });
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

  const templates: { id: TemplateId | 'modern' | 'grid4' | 'minimalist' | 'bold'; name: string; description: string; color: string }[] = [
    { id: 'modern', name: 'Modern Row', description: 'Premium single-column card layout.', color: '#16a34a' },
    { id: 'grid4', name: 'Elite Grid', description: 'Balanced 2-column professional grid.', color: '#2563eb' },
    { id: 'minimalist', name: 'Pure Minimal', description: 'High-end boutique list aesthetic.', color: '#1c1917' },
    { id: 'bold', name: 'Impact Pro', description: 'Dynamic, high-energy brand layout.', color: '#dc2626' },
  ];

  const applyTemplate = (t: typeof templates[0]) => {
    let newDesign = { ...config.design };
    if (t.id === 'modern') {
      newDesign = { ...newDesign, primaryColor: '#0f172a', secondaryColor: '#f8fafc', borderRadius: 'large', fontFamily: 'system', showShadows: true };
    } else if (t.id === 'grid4') {
      newDesign = { ...newDesign, primaryColor: '#1e40af', secondaryColor: '#eff6ff', borderRadius: 'medium', fontFamily: 'system', showShadows: true };
    } else if (t.id === 'minimalist') {
      newDesign = { ...newDesign, primaryColor: '#000000', secondaryColor: '#ffffff', borderRadius: 'small', fontFamily: 'serif', showShadows: false };
    } else if (t.id === 'bold') {
      newDesign = { ...newDesign, primaryColor: '#4338ca', secondaryColor: '#eef2ff', borderRadius: 'large', fontFamily: 'system', showShadows: true };
    }
    setConfig(prev => ({ ...prev, template: t.id as TemplateId, design: newDesign }));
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
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold">Q</div>
            <h1 className="font-display font-bold text-xl">QuickStore</h1>
          </div>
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
                <div className="space-y-2"><Label>Store Logo (Image URL)</Label><Input placeholder="https://..." value={config.details.logoUrl || ''} onChange={e => updateDetails('logoUrl', e.target.value)} /></div>
                <div className="space-y-2"><Label>Shop Name</Label><Input value={config.details.name} onChange={e => updateDetails('name', e.target.value)} /></div>
                <div className="space-y-2"><Label>Tagline</Label><Input value={config.details.tagline} onChange={e => updateDetails('tagline', e.target.value)} /></div>
                <div className="space-y-2"><Label>Address</Label><Textarea value={config.details.address} onChange={e => updateDetails('address', e.target.value)} /></div>
                <div className="space-y-2"><Label>WhatsApp Number</Label><Input placeholder="e.g. 1234567890" value={config.details.whatsapp} onChange={e => updateDetails('whatsapp', e.target.value)} /></div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-4 m-0">
                <div className="grid grid-cols-1 gap-3">
                  {templates.map(t => (
                    <button key={t.id} onClick={() => applyTemplate(t)} className={cn("flex items-center justify-between p-3 rounded-lg border text-left transition-all hover:bg-muted", config.template === t.id ? "border-primary ring-1 ring-primary bg-primary/5" : "border-border")}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-md shadow-sm" style={{ backgroundColor: t.color }}></div>
                        <div><div className="font-semibold text-sm">{t.name}</div><div className="text-xs text-muted-foreground">{t.description}</div></div>
                      </div>
                      {config.template === t.id && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="products" className="space-y-4 m-0">
                <div className="flex items-center justify-between"><h2 className="font-semibold">Inventory</h2><Button size="sm" onClick={addProduct}><Plus className="w-4 h-4 mr-1" /> Add</Button></div>
                {config.products.map((product) => (
                  <Card key={product.id} className="p-3 space-y-2">
                    <div className="flex gap-2"><Input value={product.name} onChange={e => updateProduct(product.id, { name: e.target.value })} className="h-8 text-sm flex-1" /><Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteProduct(product.id)}><Trash2 className="w-4 h-4" /></Button></div>
                    <div className="grid grid-cols-3 gap-2">
                      <Input type="number" value={product.price} onChange={e => updateProduct(product.id, { price: parseFloat(e.target.value) })} className="h-8 text-sm" />
                      <Input value={product.unit} onChange={e => updateProduct(product.id, { unit: e.target.value })} className="h-8 text-sm" />
                      <Input value={product.category} onChange={e => updateProduct(product.id, { category: e.target.value })} className="h-8 text-sm" />
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="design" className="space-y-6 m-0">
                <div className="space-y-4">
                  <div className="space-y-2"><Label>Primary Color</Label><Input type="color" value={config.design.primaryColor} onChange={e => updateDesign('primaryColor', e.target.value)} className="w-full h-10 p-1" /></div>
                  <div className="space-y-2"><Label>Secondary Color</Label><Input type="color" value={config.design.secondaryColor} onChange={e => updateDesign('secondaryColor', e.target.value)} className="w-full h-10 p-1" /></div>
                  <div className="flex items-center justify-between"><Label>Shadows</Label><Switch checked={config.design.showShadows} onCheckedChange={c => updateDesign('showShadows', c)} /></div>
                </div>
              </TabsContent>

              <TabsContent value="export" className="space-y-4 m-0">
                <Button className="w-full h-12 text-lg" onClick={() => generateSite(config)}><Download className="w-5 h-5 mr-2" /> Download Website</Button>
                <Button variant="outline" className="w-full" onClick={copyHtml}><Copy className="w-4 h-4 mr-2" /> Copy HTML Code</Button>
              </TabsContent>
            </div>
          </ScrollArea>
        </Tabs>
      </div>

      <div className="flex-1 flex flex-col h-full bg-gray-100 p-8 overflow-hidden items-center justify-center">
        <div className="relative w-[375px] h-[800px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-gray-900 overflow-hidden flex flex-col">
          <style>{`
            .preview-root {
              --primary: ${config.design.primaryColor};
              --secondary: ${config.design.secondaryColor};
              --radius: ${config.design.borderRadius === 'small' ? '4px' : config.design.borderRadius === 'medium' ? '8px' : config.design.borderRadius === 'large' ? '16px' : '0px'};
              --shadow: ${config.design.showShadows ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'};
              --font-main: ${config.design.fontFamily === 'serif' ? 'Georgia, serif' : config.design.fontFamily === 'mono' ? 'monospace' : 'system-ui, sans-serif'};
              font-family: var(--font-main);
              height: 100%; display: flex; flex-direction: column;
            }
            .preview-root .header-bg { background: white; border-bottom: 1px solid #eee; }
            .template-bold .header-bg { background: var(--primary); color: white; border-bottom: none; }
            .preview-root .hero-bg { background: var(--secondary); padding: 2rem 1rem; text-align: center; margin-bottom: 2rem; }
            .template-bold .hero-bg { transform: skewY(-2deg); margin: 2rem 0; padding: 3rem 1rem; border-radius: 0; }
            .preview-root .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; padding: 1rem; }
            .template-modern .grid { grid-template-columns: 1fr; }
            .preview-root .product-card { background: white; border: 1px solid #eee; padding: 1rem; border-radius: var(--radius); box-shadow: var(--shadow); display: flex; flex-direction: column; }
            .template-minimalist .product-card { border: none; border-bottom: 1px solid #eee; border-radius: 0; box-shadow: none; }
            .template-modern .product-card { flex-direction: row; align-items: center; }
          `}</style>
          
          <div className={`preview-root template-${config.template}`}>
            <div 
              className="header-bg p-4 flex justify-between items-center transition-colors cursor-pointer hover:ring-2 hover:ring-primary/30 rounded-t-lg"
              onClick={() => handlePreviewClick('details')}
            >
              <div className="flex items-center gap-2">
                {config.details.logoUrl && <img src={config.details.logoUrl} alt="Logo" className="h-8 w-auto rounded-md object-contain" />}
                <h1 className="font-bold">{config.details.name}</h1>
              </div>
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="flex-1 overflow-y-auto bg-white pb-20">
              <div 
                className="hero-bg transition-all cursor-pointer hover:ring-2 hover:ring-primary/30"
                style={{ background: `linear-gradient(135deg, ${config.design.secondaryColor} 0%, #ffffff 100%)` }}
                onClick={() => handlePreviewClick('details')}
              >
                <h2 className="font-bold text-lg">{config.details.tagline}</h2>
                <p className="text-xs opacity-70">{config.details.address}</p>
              </div>
              <div className="px-4 mb-4">
                <div 
                  className="w-full h-10 bg-gray-100 rounded-full flex items-center px-4 text-gray-400 text-sm cursor-pointer hover:bg-gray-200 transition-colors"
                  onClick={() => handlePreviewClick('design')}
                >
                  Search products...
                </div>
              </div>
              <div className="grid">
                {config.products.map(p => (
                  <div 
                    key={p.id} 
                    className="product-card transition-all cursor-pointer hover:ring-2 hover:ring-primary/30 relative group"
                    onClick={() => handlePreviewClick('products')}
                  >
                    <div className="flex-1">
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.unit}</div>
                      <div className="text-primary font-bold mt-1">{config.details.currency}{p.price}</div>
                    </div>
                    <Button variant="secondary" size="sm" className="mt-2 h-7 text-xs group-hover:bg-primary group-hover:text-white transition-colors">ADD</Button>
                  </div>
                ))}
              </div>
              <div 
                className="p-8 text-center cursor-pointer hover:bg-gray-50 mt-4 border-t border-dashed"
                onClick={() => handlePreviewClick('templates')}
              >
                <p className="text-xs text-gray-400 italic">Try a different layout?</p>
              </div>
              <div className="py-6 text-center text-[10px] text-gray-400">
                Made with <span className="font-bold" style={{ color: config.design.primaryColor }}>QuickStore</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
