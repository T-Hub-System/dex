import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { AlertCircle, Copy, Check, Shield } from 'lucide-react';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const LuaObfuscator = () => {
  const [code, setCode] = useState('');
  const [obfuscatedCode, setObfuscatedCode] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('None');
  const [copied, setCopied] = useState(false);

  const obfuscationLevels = [
    { name: 'None', color: 'bg-blue-600', description: 'No obfuscation - code remains readable' },
    { name: 'Luraph', color: 'bg-cyan-600', description: 'Basic protection with Luraph' },
    { name: 'Moonveil', color: 'bg-orange-600', description: 'Advanced protection with Moonveil' },
    { name: 'Extreme', color: 'bg-red-600', description: 'Maximum security - heavily obfuscated' }
  ];

  const handleObfuscate = () => {
    if (!code.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter some code to obfuscate',
        variant: 'destructive'
      });
      return;
    }

    // Mock obfuscation
    let result = code;
    if (selectedLevel !== 'None') {
      // Simulate obfuscation
      const randomChars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      const randomString = Array.from({ length: 50 }, () => 
        randomChars[Math.floor(Math.random() * randomChars.length)]
      ).join('');
      
      result = `-- Obfuscated with ${selectedLevel}\n-- Protection Level: ${selectedLevel}\nlocal _=${randomString};(function()${code}end)()`;
    }

    setObfuscatedCode(result);
    toast({
      title: 'Success',
      description: `Code obfuscated with ${selectedLevel} level`,
    });
  };

  const copyToClipboard = async () => {
    if (!obfuscatedCode) return;
    
    try {
      await navigator.clipboard.writeText(obfuscatedCode);
      setCopied(true);
      toast({
        title: 'Copied!',
        description: 'Obfuscated code copied to clipboard'
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to copy to clipboard',
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="space-y-6">
      <Toaster />
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Lua Obfuscator</h1>
        <p className="text-gray-400">Protect your Lua scripts with advanced obfuscation</p>
      </div>

      {/* Obfuscation Level Selection */}
      <Card className="bg-gray-900/50 border-gray-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-400" />
            Obfuscation Level
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {obfuscationLevels.map((level) => (
              <button
                key={level.name}
                onClick={() => setSelectedLevel(level.name)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedLevel === level.name
                    ? `${level.color} border-white/30 scale-105`
                    : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                }`}
              >
                <p className="text-white font-bold mb-1">{level.name}</p>
                <p className="text-gray-300 text-xs">{level.description}</p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warning Messages */}
      {selectedLevel === 'None' && (
        <div className="bg-orange-600/10 border border-orange-600/30 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
          <div>
            <p className="text-orange-400 font-medium">Security Warning</p>
            <p className="text-orange-300/80 text-sm mt-1">
              Scripts will be stored without obfuscation and easily readable. This may expose sensitive information, API keys, or business logic.
            </p>
          </div>
        </div>
      )}

      {/* Code Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Original Code */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Original Code</CardTitle>
            <CardDescription className="text-gray-400">
              Enter your Lua script here
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="-- Enter your Lua code here\nprint('Hello World')\n\n-- Your code will be obfuscated\n-- based on selected level"
              className="bg-gray-950 border-gray-800 text-white font-mono min-h-[400px] resize-none"
            />
            <Button
              onClick={handleObfuscate}
              className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white"
            >
              Obfuscate Code
            </Button>
          </CardContent>
        </Card>

        {/* Obfuscated Code */}
        <Card className="bg-gray-900/50 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span>Obfuscated Code</span>
              {obfuscatedCode && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={copyToClipboard}
                  className="text-gray-400 hover:text-white"
                >
                  {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                </Button>
              )}
            </CardTitle>
            <CardDescription className="text-gray-400">
              Protected and obfuscated output
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={obfuscatedCode}
              readOnly
              placeholder="Obfuscated code will appear here after processing..."
              className="bg-gray-950 border-gray-800 text-green-400 font-mono min-h-[400px] resize-none"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LuaObfuscator;