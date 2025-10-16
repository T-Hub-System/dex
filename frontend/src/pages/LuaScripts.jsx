import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Edit, Trash2, Copy, Check, ExternalLink } from 'lucide-react';
import { loadScripts, saveScripts } from '../mock-data';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const LuaScripts = () => {
  const [scripts, setScripts] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingScript, setEditingScript] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    service: '',
    description: '',
    obfuscation: 'None',
    code: ''
  });

  useEffect(() => {
    setScripts(loadScripts());
  }, []);

  const handleSave = () => {
    if (!formData.name || !formData.code) {
      toast({
        title: 'Error',
        description: 'Name and code are required',
        variant: 'destructive'
      });
      return;
    }

    const script = {
      id: editingScript ? editingScript.id : Date.now().toString(),
      ...formData,
      link: `https://api.texe-ware.dev/scripts/${Math.random().toString(36).substring(2, 15)}`,
      createdAt: editingScript ? editingScript.createdAt : new Date().toISOString().split('T')[0],
      status: 'active'
    };

    let updatedScripts;
    if (editingScript) {
      updatedScripts = scripts.map(s => s.id === script.id ? script : s);
    } else {
      updatedScripts = [script, ...scripts];
    }

    setScripts(updatedScripts);
    saveScripts(updatedScripts);
    
    toast({
      title: 'Success',
      description: editingScript ? 'Script updated successfully' : 'Script created successfully'
    });

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedScripts = scripts.filter(s => s.id !== id);
    setScripts(updatedScripts);
    saveScripts(updatedScripts);
    
    toast({
      title: 'Deleted',
      description: 'Script removed successfully'
    });
  };

  const handleEdit = (script) => {
    setEditingScript(script);
    setFormData({
      name: script.name,
      service: script.service,
      description: script.description,
      obfuscation: script.obfuscation,
      code: script.code
    });
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setEditingScript(null);
    setFormData({
      name: '',
      service: '',
      description: '',
      obfuscation: 'None',
      code: ''
    });
  };

  const copyLink = async (link, id) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopiedId(id);
      toast({
        title: 'Copied!',
        description: 'Script link copied to clipboard'
      });
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to copy link',
        variant: 'destructive'
      });
    }
  };

  const getObfuscationColor = (level) => {
    const colors = {
      'None': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
      'Luraph': 'bg-cyan-600/20 text-cyan-400 border-cyan-600/30',
      'Moonveil': 'bg-orange-600/20 text-orange-400 border-orange-600/30',
      'Extreme': 'bg-red-600/20 text-red-400 border-red-600/30'
    };
    return colors[level] || colors['None'];
  };

  return (
    <div className="space-y-6">
      <Toaster />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Lua Scripts</h1>
          <p className="text-gray-400">Manage and deploy your Lua scripts</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              New Script
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-white">
                {editingScript ? 'Edit Script' : 'Create New Script'}
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {editingScript ? 'Modify your script details' : 'Add a new Lua script to your collection'}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Script Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g., Texe-Ware-AI"
                    className="bg-gray-950 border-gray-800 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Service</Label>
                  <Input
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    placeholder="e.g., Premium-Service"
                    className="bg-gray-950 border-gray-800 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Description</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Brief description of your script..."
                  className="bg-gray-950 border-gray-800 text-white"
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Obfuscation Level</Label>
                <div className="grid grid-cols-4 gap-2">
                  {['None', 'Luraph', 'Moonveil', 'Extreme'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setFormData({...formData, obfuscation: level})}
                      className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                        formData.obfuscation === level
                          ? getObfuscationColor(level)
                          : 'bg-gray-800/50 border-gray-700 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-white">Lua Code *</Label>
                <Textarea
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  placeholder="-- Your Lua code here\nprint('Hello World')"
                  className="bg-gray-950 border-gray-800 text-white font-mono"
                  rows={8}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  {editingScript ? 'Update Script' : 'Create Script'}
                </Button>
                <Button
                  onClick={() => {
                    setIsDialogOpen(false);
                    resetForm();
                  }}
                  variant="outline"
                  className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Scripts List */}
      <div className="grid gap-4">
        {scripts.map((script) => (
          <Card key={script.id} className="bg-gray-900/50 border-gray-800 hover:border-red-600/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-white">{script.name}</h3>
                    <Badge className={getObfuscationColor(script.obfuscation)}>
                      {script.obfuscation}
                    </Badge>
                    {script.service && (
                      <Badge className="bg-gray-700/50 text-gray-300">
                        {script.service}
                      </Badge>
                    )}
                  </div>
                  {script.description && (
                    <p className="text-gray-400 mb-3">{script.description}</p>
                  )}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-gray-950 px-3 py-2 rounded-lg border border-gray-800 flex-1">
                      <ExternalLink className="w-4 h-4 text-gray-500" />
                      <code className="text-sm text-gray-400 truncate">{script.link}</code>
                    </div>
                    <Button
                      size="icon"
                      onClick={() => copyLink(script.link, script.id)}
                      className="bg-gray-800 hover:bg-gray-700"
                    >
                      {copiedId === script.id ? (
                        <Check className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Created: {script.createdAt}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="icon"
                    onClick={() => handleEdit(script)}
                    className="bg-gray-800 hover:bg-gray-700"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    onClick={() => handleDelete(script.id)}
                    className="bg-red-600/20 hover:bg-red-600/30 text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {scripts.length === 0 && (
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-12 text-center">
              <p className="text-gray-400 mb-4">No scripts yet. Create your first script to get started!</p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Script
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LuaScripts;