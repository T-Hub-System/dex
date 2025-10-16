import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Plus, Trash2, Shield } from 'lucide-react';
import { loadHWIDs, saveHWIDs } from '../mock-data';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const HWIDManager = () => {
  const [hwids, setHwids] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    hwid: '',
    username: '',
    service: '',
    expiresAt: ''
  });

  useEffect(() => {
    setHwids(loadHWIDs());
  }, []);

  const handleSave = () => {
    if (!formData.hwid || !formData.username) {
      toast({
        title: 'Error',
        description: 'HWID and username are required',
        variant: 'destructive'
      });
      return;
    }

    const newHWID = {
      id: Date.now().toString(),
      ...formData,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    const updatedHwids = [newHWID, ...hwids];
    setHwids(updatedHwids);
    saveHWIDs(updatedHwids);
    
    toast({
      title: 'Success',
      description: 'HWID added successfully'
    });

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id) => {
    const updatedHwids = hwids.filter(h => h.id !== id);
    setHwids(updatedHwids);
    saveHWIDs(updatedHwids);
    
    toast({
      title: 'Deleted',
      description: 'HWID removed successfully'
    });
  };

  const resetForm = () => {
    setFormData({
      hwid: '',
      username: '',
      service: '',
      expiresAt: ''
    });
  };

  const isExpired = (date) => {
    if (!date) return false;
    return new Date(date) < new Date();
  };

  return (
    <div className="space-y-6">
      <Toaster />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">HWID Management</h1>
          <p className="text-gray-400">Manage hardware IDs and access control</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add HWID
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-gray-900 border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle className="text-white">Add New HWID</DialogTitle>
              <DialogDescription className="text-gray-400">
                Register a new hardware ID for access control
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-white">HWID *</Label>
                <Input
                  value={formData.hwid}
                  onChange={(e) => setFormData({...formData, hwid: e.target.value})}
                  placeholder="HWID-ABC-123-DEF-456"
                  className="bg-gray-950 border-gray-800 text-white font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Username *</Label>
                <Input
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  placeholder="User123"
                  className="bg-gray-950 border-gray-800 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Service</Label>
                <Input
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  placeholder="Premium-Service"
                  className="bg-gray-950 border-gray-800 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-white">Expiration Date</Label>
                <Input
                  type="date"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({...formData, expiresAt: e.target.value})}
                  className="bg-gray-950 border-gray-800 text-white"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  onClick={handleSave}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  Add HWID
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

      {/* HWIDs List */}
      <div className="grid gap-4">
        {hwids.map((hwid) => (
          <Card key={hwid.id} className="bg-gray-900/50 border-gray-800 hover:border-red-600/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-white">{hwid.username}</h3>
                      <Badge className={isExpired(hwid.expiresAt) 
                        ? 'bg-red-600/20 text-red-400 border-red-600/30'
                        : 'bg-green-600/20 text-green-400 border-green-600/30'
                      }>
                        {isExpired(hwid.expiresAt) ? 'Expired' : 'Active'}
                      </Badge>
                      {hwid.service && (
                        <Badge className="bg-gray-700/50 text-gray-300">
                          {hwid.service}
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-400 font-mono">{hwid.hwid}</p>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <span>Created: {hwid.createdAt}</span>
                        {hwid.expiresAt && (
                          <span>Expires: {hwid.expiresAt}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <Button
                  size="icon"
                  onClick={() => handleDelete(hwid.id)}
                  className="bg-red-600/20 hover:bg-red-600/30 text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {hwids.length === 0 && (
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-12 text-center">
              <p className="text-gray-400 mb-4">No HWIDs registered yet. Add your first HWID to get started!</p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add First HWID
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default HWIDManager;