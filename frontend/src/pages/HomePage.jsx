import React, { useState, useEffect } from 'react';
import { Copy, Check, ExternalLink, Shield, Zap, Lock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { scriptInfo, loadLogs } from '../mock';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const HomePage = () => {
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    setLogs(loadLogs());
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(scriptInfo.scriptCode);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Script code copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Toaster />
      
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-cyan-400" />
            <span className="text-xl font-bold text-white">Junkie Dev</span>
          </div>
          <Button 
            onClick={() => window.open(scriptInfo.discordLink, '_blank')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Join Discord
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center space-y-6">
          <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 px-4 py-1 text-sm">
            {scriptInfo.version}
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white">
            {scriptInfo.name}
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            {scriptInfo.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button 
              size="lg"
              onClick={() => window.open(scriptInfo.discordLink, '_blank')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg"
            >
              <ExternalLink className="mr-2 h-5 w-5" />
              Join Community
            </Button>
          </div>
        </div>
      </section>

      {/* Script Code Section */}
      <section className="container mx-auto px-4 py-12">
        <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Lock className="h-5 w-5 text-cyan-400" />
              Script Code
            </CardTitle>
            <CardDescription className="text-slate-400">
              Copy and paste this code to execute the script
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 pr-12 overflow-x-auto">
                <code className="text-cyan-400 text-sm font-mono break-all">
                  {scriptInfo.scriptCode}
                </code>
              </div>
              <Button
                size="icon"
                onClick={copyToClipboard}
                className="absolute top-2 right-2 bg-slate-800 hover:bg-slate-700"
              >
                {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scriptInfo.features.map((feature, index) => (
            <Card key={index} className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-cyan-500/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-cyan-400" />
                  {feature}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Changelog Section */}
      <section className="container mx-auto px-4 py-12 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Changelog</h2>
        <div className="max-w-3xl mx-auto space-y-6">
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
                  <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                    {log.version}
                  </Badge>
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
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-400">
            © 2025 Junkie Development. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;