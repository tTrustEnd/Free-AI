import { useState, useEffect } from 'react';

const SettingsPage = () => {
  // State management for form fields
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('gpt-4');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(150);
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');

  // Load existing settings from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('settings');
    if (saved) {
      const savedSettings = JSON.parse(saved);
      setApiKey(savedSettings.apiKey || '');
      setModel(savedSettings.model || 'gpt-4');
      setTemperature(savedSettings.temperature || 0.7);
      setMaxTokens(savedSettings.maxTokens || 150);
      setLanguage(savedSettings.language || 'en');
      setTheme(savedSettings.theme as any || 'light');
    }
  }, []);

  // Save settings to localStorage whenever any field changes
  const saveSettings = () => {
    const settings = {
      apiKey,
      model,
      temperature,
      maxTokens,
      language,
      theme,
    };
    localStorage.setItem('settings', JSON.stringify(settings));
  };

  // Save settings whenever any dependency changes
  useEffect(() => {
    saveSettings();
  }, [apiKey, model, temperature, maxTokens, language, theme]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(); // ensure latest values are saved
    // Optionally show a confirmation message
    // alert('Settings saved!');
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-semibold mb-4">Settings</h2>

      {/* API Key */}
      <div className="space-y-2">
        <label className="block text-sm font-medium mb-1">API Key</label>
        <input
          type="text"
          placeholder="Enter API Key"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />
      </div>

      {/* Model */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Model</label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="gpt-4">GPT-4</option>
          <option value="claude">Claude</option>
          <option value="gemini">Gemini</option>
        </select>
      </div>

      {/* Temperature */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Temperature</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full"
        />
        <p className="text-sm text-gray-500 mt-1">{temperature.toFixed(2)}</p>
      </div>

      {/* Max Tokens */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Max Tokens</label>
        <input
          type="number"
          min="1"
          value={maxTokens}
          onChange={(e) => setMaxTokens(parseInt(e.target.value))}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Language */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full p-2 border rounded"
        >
          <option value="en">English</option>
          <option value="vi">Vietnamese</option>
          <option value="es">Spanish</option>
        </select>
      </div>

      {/* Theme */}
      <div className="space-y-2">
        <label className="block text-sm font-medium">Theme</label>
        <div className="flex flex-col space-y-2 md:flex-row items-center">
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="theme"
              value="light"
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
            />
            Light
          </label>
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
            />
            Dark
          </label>
          <label className="inline-flex items-center space-x-2">
            <input
              type="radio"
              name="theme"
              value="system"
              checked={theme === 'system'}
              onChange={() => setTheme('system')}
            />
            System
          </label>
        </div>
      </div>

      {/* Save Button */}
      <button
        type="submit"
        onClick={handleSubmit}
        className="w-full py-2 px-4 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
      >
        Save Settings
      </button>
    </div>
  );
};

export default SettingsPage;