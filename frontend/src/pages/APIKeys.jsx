import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Trash2, Copy, Check, Key } from 'lucide-react';
import { loadAPIKeys, saveAPIKeys } from '../mock-data';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const APIKeys = () => {
  const [apiKeys, setApiKeys] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    permissions: []
  });

  const availablePermissions = [
    'scripts.read',
    'scripts.write',
    'hwid.read',
    'hwid.write',
    'admin.access'
  ];

  useEffect(() => {
    setApiKeys(loadAPIKeys());
  }, []);

  const generateKey = () => {
    const prefix = 'texe_';
    const random = Math.random().toString(36).substring(2, 15) + 
                   Math.random().toString(36).substring(2, 15) +
                   Math.random().toString(36).substring(2, 15);
    return prefix + random;
  };

  const handleSave = () => {
    if (!formData.name) {
      toast({
        title: 'Error',
        description: 'Key name is required',
        variant: 'destructive'
      });
      return;
    }

    const newKey = {
      id: Date.now().toString(),
      name: formData.name,
      key: generateKey(),
      permissions: formData.permissions,
      createdAt: new Date().toISOString().split('T')[0],
      lastUsed: 'Never'
    };

    const updatedKeys = [newKey, ...apiKeys];
    setApiKeys(updatedKeys);
    saveAPIKeys(updatedKeys);
    
    toast({
      title: 'Success',
      description: 'API Key created successfully'
    });

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedKeys = apiKeys.filter(k => k.id !== id);
    setApiKeys(updatedKeys);
    saveAPIKeys(updatedKeys);
    
    toast({
      title: 'Deleted',
      description: 'API Key removed successfully'
    });
  };

  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      permissions: []
    });
  };

  const copyKey = async (key, id) => {
    try {
      await navigator.clipboard.writeText(key);
      setCopiedId(id);
      toast({
        title: 'Copied!',
        description: 'API Key copied to clipboard'
      });
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to copy key',
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="space-y-6">
      <Toaster />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">API Keys</h1>
          <p className="text-gray-400">Manage API keys for programmatic access</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create API Key
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Create New API Key</DialogTitle>
              <DialogDescription className="text-gray-400">
                Generate a new API key with specific permissions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-white">Key Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Production API Key"
                  className="bg-gray-950 border-gray-800 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Permissions</Label>
                <div className="space-y-2">
                  {availablePermissions.map((permission) => (
                    <label
                      key={permission}
                      className="flex items-center gap-3 p-3 bg-gray-950 rounded-lg border border-gray-800 cursor-pointer hover:border-gray-700 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                        className="w-4 h-4 accent-red-600"
                      />
                      <span className="text-white text-sm font-mono">{permission}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  Create Key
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

      {/* API Keys List */}
      <div className="grid gap-4">
        {apiKeys.map((apiKey) => (
          <Card key={apiKey.id} className="bg-gray-900/50 border-gray-800 hover:border-red-600/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center">
                    <Key className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{apiKey.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-2 bg-gray-950 px-3 py-2 rounded-lg border border-gray-800 flex-1">
                        <code className="text-sm text-gray-400 truncate font-mono">{apiKey.key}</code>
                      </div>
                      <Button
                        size="icon"
                        onClick={() => copyKey(apiKey.key, apiKey.id)}
                        className="bg-gray-800 hover:bg-gray-700"
                      >
                        {copiedId === apiKey.id ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {apiKey.permissions.map((perm) => (
                        <Badge key={perm} className="bg-red-600/20 text-red-400 border-red-600/30 text-xs">
                          {perm}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-4 text-xs text-gray-500">
                      <span>Created: {apiKey.createdAt}</span>
                      <span>Last used: {apiKey.lastUsed}</span>
                    </div>
                  </div>
                </div>
                <Button
                  size="icon"
                  onClick={() => handleDelete(apiKey.id)}
                  className="bg-red-600/20 hover:bg-red-600/30 text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {apiKeys.length === 0 && (
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-12 text-center">
              <p className="text-gray-400 mb-4">No API keys yet. Create your first API key to get started!</p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create First Key
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default APIKeys;