import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Home, Save } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { loadLogs, saveLogs } from '../mock';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [newLog, setNewLog] = useState({
    version: '',
    title: '',
    date: new Date().toISOString().split('T')[0],
    changes: ['']
  });

  useEffect(() => {
    setLogs(loadLogs());
  }, []);

  const handleAddChange = () => {
    setNewLog({
      ...newLog,
      changes: [...newLog.changes, '']
    });
  };

  const handleChangeInput = (index, value) => {
    const updatedChanges = [...newLog.changes];
    updatedChanges[index] = value;
    setNewLog({ ...newLog, changes: updatedChanges });
  };

  const handleRemoveChange = (index) => {
    const updatedChanges = newLog.changes.filter((_, i) => i !== index);
    setNewLog({ ...newLog, changes: updatedChanges });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newLog.version || !newLog.title || newLog.changes.some(c => !c.trim())) {
      toast({
        title: "Error",
        description: "Please fill all fields",
        variant: "destructive"
      });
      return;
    }

    const log = {
      id: Date.now().toString(),
      ...newLog,
      changes: newLog.changes.filter(c => c.trim())
    };

    const updatedLogs = [log, ...logs];
    setLogs(updatedLogs);
    saveLogs(updatedLogs);

    setNewLog({
      version: '',
      title: '',
      date: new Date().toISOString().split('T')[0],
      changes: ['']
    });

    toast({
      title: "Success",
      description: "Changelog added successfully",
    });
  };

  const handleDeleteLog = (id) => {
    const updatedLogs = logs.filter(log => log.id !== id);
    setLogs(updatedLogs);
    saveLogs(updatedLogs);
    
    toast({
      title: "Deleted",
      description: "Changelog removed successfully",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Toaster />
      
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          <Button 
            onClick={() => navigate('/')}
            variant="outline"
            className="border-slate-700 text-white hover:bg-slate-800"
          >
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Add New Log Form */}
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle className="text-white">Add New Changelog</CardTitle>
            <CardDescription className="text-slate-400">
              Create a new changelog entry
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="version" className="text-white">Version</Label>
                  <Input
                    id="version"
                    placeholder="e.g., v1.0.1"
                    value={newLog.version}
                    onChange={(e) => setNewLog({ ...newLog, version: e.target.value })}
                    className="bg-slate-950 border-slate-800 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-white">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newLog.date}
                    onChange={(e) => setNewLog({ ...newLog, date: e.target.value })}
                    className="bg-slate-950 border-slate-800 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="text-white">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Bug Fixes and Improvements"
                  value={newLog.title}
                  onChange={(e) => setNewLog({ ...newLog, title: e.target.value })}
                  className="bg-slate-950 border-slate-800 text-white"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Changes</Label>
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddChange}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Change
                  </Button>
                </div>
                
                {newLog.changes.map((change, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      placeholder="Describe the change..."
                      value={change}
                      onChange={(e) => handleChangeInput(index, e.target.value)}
                      className="bg-slate-950 border-slate-800 text-white flex-1"
                    />
                    {newLog.changes.length > 1 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        onClick={() => handleRemoveChange(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <Button 
                type="submit" 
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                <Save className="mr-2 h-4 w-4" />
                Save Changelog
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Existing Logs */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Existing Changelogs</h2>
          {logs.map((log) => (
            <Card key={log.id} className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-white">{log.title}</CardTitle>
                    <CardDescription className="text-slate-400">
                      {log.date} • {log.version}
                    </CardDescription>
                  </div>
                  <Button
                    size="icon"
                    variant="destructive"
                    onClick={() => handleDeleteLog(log.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {log.changes.map((change, idx) => (
                    <li key={idx} className="text-slate-300 flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{change}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;