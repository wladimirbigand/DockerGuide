import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, Terminal, Layers, FileText, HardDrive, Network, 
  Settings, Copy, Check, Info, AlertTriangle, Server, Home, 
  Building2, Monitor, ArrowRight, FolderSync, Database, RefreshCw, FileSearch, HelpCircle
} from 'lucide-react';

import { FaDocker } from "react-icons/fa";

export default function App() {
  const [containerName, setContainerName] = useState('monsite');
  const [port, setPort] = useState('8080');
  const [activeOsTab, setActiveOsTab] = useState('windows');
  const [copiedCode, setCopiedCode] = useState(null);
  const [activeMenu, setActiveMenu] = useState('intro');
  const [showTooltip, setShowTooltip] = useState(false);

  const mainRef = useRef(null);
  const tooltipRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setShowTooltip(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuChange = (id) => {
    setActiveMenu(id);
    if (mainRef.current) {
      mainRef.current.scrollTop = 0; // Remonte la zone de scroll interne parfaitement
    }
    window.scrollTo(0, 0); // Remonte la fenêtre mobile
  };

  const copyToClipboard = (code) => {
    const textArea = document.createElement("textarea");
    textArea.value = code;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Erreur lors de la copie', err);
    }
    document.body.removeChild(textArea);
  };

  const CodeBlock = ({ code, language = 'bash' }) => (
    <div className="relative bg-slate-900 rounded-lg p-4 border border-slate-800 font-mono text-sm overflow-x-auto my-3 group">
      <button 
        onClick={() => copyToClipboard(code)}
        className="absolute top-2 right-2 p-2 bg-slate-800 rounded hover:bg-slate-700 text-slate-300 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        title="Copier le code"
      >
        {copiedCode === code ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
      </button>
      <pre className="text-slate-300 whitespace-pre-wrap">{code}</pre>
    </div>
  );

  const Alert = ({ type = 'info', children }) => {
    const isWarning = type === 'warning';
    return (
      <div className={`p-4 rounded-lg flex items-start gap-3 my-4 ${isWarning ? 'bg-orange-950/50 border border-orange-900 text-orange-200' : 'bg-blue-950/50 border border-blue-900 text-blue-200'}`}>
        {isWarning ? <AlertTriangle className="mt-0.5 shrink-0 text-orange-400" size={20} /> : <Info className="mt-0.5 shrink-0 text-[#1D63ED]" size={20} />}
        <div className="flex-1 leading-relaxed">{children}</div>
      </div>
    );
  };

  const menuItems = [
    { id: 'intro', icon: Box, label: 'Introduction' },
    { id: 'install', icon: Settings, label: 'Installation' },
    { id: 'images', icon: Layers, label: 'Images' },
    { id: 'containers', icon: Terminal, label: 'Conteneurs' },
    { id: 'dockerfile', icon: FileText, label: 'Dockerfile' },
    { id: 'volumes', icon: HardDrive, label: 'Volumes' },
    { id: 'network', icon: Network, label: 'Réseaux' },
    { id: 'compose', icon: Server, label: 'Docker Compose' },
  ];

  const activeMenuIndex = menuItems.findIndex(item => item.id === activeMenu);
  const progressPercentage = ((activeMenuIndex + 1) / menuItems.length) * 100;

  return (
    <div className="h-screen bg-slate-950 text-slate-200 font-sans flex flex-col overflow-hidden relative">
      
      {/* Barre de progression globale */}
      <div className="w-full h-1 bg-slate-900 z-50 shrink-0">
        <div 
          className="h-full bg-[#1D63ED] transition-all duration-500 ease-out shadow-[0_0_10px_#1D63ED]"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Top Navbar: Logo + Variables alignées */}
      <header className="flex flex-col md:flex-row border-b border-slate-800 bg-slate-950/90 backdrop-blur-md z-40 shrink-0 shadow-md">
        
        {/* Logo aligné avec la sidebar (largeur w-64) */}
        <div className="flex items-center gap-3 w-full md:w-64 px-4 md:px-6 py-4 border-b md:border-b-0 md:border-r border-slate-800 shrink-0">
          <FaDocker className="text-[#1D63ED]" size={32} />
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-tight">Docker <span className="text-[#1D63ED]">Guide</span></h1>
          </div>
        </div>
        
        {/* Variables Interactives espacées */}
        <div className="flex-1 flex flex-wrap md:flex-nowrap items-center gap-6 md:gap-8 px-4 md:px-8 py-3">
          <div className="relative" ref={tooltipRef}>
            <button 
              type="button"
              className="flex items-center gap-1.5 cursor-pointer shrink-0 outline-none"
              onClick={() => setShowTooltip(!showTooltip)}
            >
               <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Variables</span>
               <HelpCircle size={15} className={`transition-colors ${showTooltip ? 'text-white' : 'text-[#1D63ED]'}`} />
            </button>
             
             {/* Tooltip Click */}
             <div 
               className={`absolute top-full left-0 mt-3 w-64 bg-slate-800 border border-[#1D63ED]/50 text-slate-200 text-xs p-3 rounded-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-200 z-[100] text-left cursor-default ${showTooltip ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'}`}
               onClick={(e) => e.stopPropagation()}
             >
               Modifiez ces champs de Nom et Port. Ils mettront à jour automatiquement les commandes dans tout le guide !
             </div>
          </div>
          
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:border-[#1D63ED] focus-within:ring-1 focus-within:ring-[#1D63ED] transition-all">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pt-0.5">Nom</span>
              <div className="h-4 w-px bg-slate-700"></div>
              <input 
                type="text" 
                value={containerName} 
                onChange={(e) => setContainerName(e.target.value)}
                className="bg-transparent text-sm text-[#1D63ED] font-mono font-bold w-24 outline-none placeholder-slate-700 transition-colors"
                placeholder="monsite"
              />
            </div>

            <div className="flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 focus-within:border-[#1D63ED] focus-within:ring-1 focus-within:ring-[#1D63ED] transition-all">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pt-0.5">Port</span>
              <div className="h-4 w-px bg-slate-700"></div>
              <input 
                type="text" 
                value={port} 
                onChange={(e) => setPort(e.target.value)}
                className="bg-transparent text-sm text-[#1D63ED] font-mono font-bold w-16 outline-none placeholder-slate-700 transition-colors"
                placeholder="8080"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Conteneur Layout: Sidebar + Main */}
      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-950 flex flex-col z-10 shrink-0">
          <nav className="flex-1 overflow-x-auto md:overflow-y-auto py-4 scrollbar-hide">
            <ul className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 px-3">
              {menuItems.map(item => (
                <li key={item.id} className="shrink-0">
                  <button 
                    onClick={() => handleMenuChange(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeMenu === item.id ? 'bg-[#1D63ED]/10 text-[#1D63ED]' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
                  >
                    <item.icon size={18} />
                    <span className="hidden md:inline">{item.label}</span>
                    <span className="md:hidden">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main ref={mainRef} className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 relative scroll-smooth bg-slate-950">
          <div className="max-w-4xl mx-auto pb-24">
            
          {/* 1 - Introduction */}
          <section id="intro" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'intro' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Box className="text-[#1D63ED]" /> 1. Qu'est-ce que Docker ?</h2>
            </div>
            <p className="text-lg leading-relaxed text-slate-300">
              Docker est un outil de conteneurisation. Il permet d'empaqueter une application avec tout ce dont elle a besoin — code, dépendances, configuration — dans une unité portable appelée conteneur.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative overflow-hidden group hover:border-orange-500/50 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Building2 size={24} className="text-orange-400"/> Machine Virtuelle (VM)</h3>
                <p className="text-slate-400 text-sm mb-4">Une machine virtuelle embarque un système d'exploitation complet.</p>
                <div className="bg-slate-950 p-4 rounded-lg text-sm text-center border border-slate-800">
                  <span className="block font-bold text-slate-300 mb-2">Analogie :</span>
                  Une maison avec ses propres fondations.
                </div>
              </div>
              
              <div className="bg-slate-900 p-6 rounded-xl border border-[#1D63ED]/30 relative overflow-hidden shadow-[0_0_15px_rgba(29,99,237,0.1)] group hover:border-[#1D63ED]/60 transition-colors">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#1D63ED]/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2"><Home size={24} className="text-[#1D63ED]"/> Conteneur Docker</h3>
                <p className="text-slate-400 text-sm mb-4">Partage le noyau du système hôte. Démarre en quelques secondes, consomme moins de ressources et se déplace sans friction.</p>
                <div className="bg-slate-950 p-4 rounded-lg text-sm text-center border border-[#1D63ED]/20">
                  <span className="block font-bold text-[#1D63ED] mb-2">Analogie :</span>
                  Un appartement dans un immeuble — structure partagée, espace isolé.
                </div>
              </div>
            </div>

            <Alert type="info">
              <strong className="text-white block mb-1">Pourquoi Docker est incontournable ?</strong>
              Un projet développé sous Windows doit fonctionner de façon identique sous Mac ou Linux : Docker le garantit. Fini le classique "ça marche sur ma machine". Adopté massivement en entreprise (intégration continue, microservices).
            </Alert>
          </section>

          {/* 2 - Installation */}
          <section id="install" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'install' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Settings className="text-[#1D63ED]" /> 2. Installation et prise en main</h2>
            </div>
            <p className="text-lg leading-relaxed text-slate-300">
              Docker Desktop est la solution recommandée pour commencer. Il inclut le moteur Docker, Docker Compose et une interface graphique unifiée pour tous les OS.
            </p>
            
            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-md mb-8">
              <div className="flex border-b border-slate-800">
                <button onClick={() => setActiveOsTab('windows')} className={`flex-1 py-4 px-4 text-sm font-medium transition-colors ${activeOsTab === 'windows' ? 'bg-slate-800 text-white border-b-2 border-[#1D63ED]' : 'text-slate-400 hover:bg-slate-800/50'}`}>Windows / macOS</button>
                <button onClick={() => setActiveOsTab('linux')} className={`flex-1 py-4 px-4 text-sm font-medium transition-colors ${activeOsTab === 'linux' ? 'bg-slate-800 text-white border-b-2 border-[#1D63ED]' : 'text-slate-400 hover:bg-slate-800/50'}`}>Linux (Debian/Ubuntu)</button>
              </div>
              <div className="p-6">
                {activeOsTab === 'windows' && (
                  <div className="animate-in fade-in">
                    <h3 className="text-lg font-bold text-white mb-2">Docker Desktop</h3>
                    <p className="text-slate-400 mb-6 leading-relaxed">La solution recommandée sous Windows et macOS. Il intègre le moteur Docker, Docker Compose, et une interface graphique ultra-complète.</p>
                    <a href="https://www.docker.com/products/docker-desktop" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#1D63ED] hover:bg-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg shadow-blue-500/20">
                      Télécharger Docker Desktop
                    </a>
                    <div className="mt-6">
                      <Alert type="warning">
                        Sous Windows, Docker Desktop nécessite <strong>WSL 2</strong> (Windows Subsystem for Linux). Il s'active automatiquement lors de l'installation dans la plupart des cas.
                      </Alert>
                    </div>
                  </div>
                )}
                {activeOsTab === 'linux' && (
                  <div className="animate-in fade-in">
                    <h3 className="text-lg font-bold text-white mb-2">Via le gestionnaire de paquets</h3>
                    <p className="text-slate-400 mb-4">Sous Linux, l'installation se fait directement en ligne de commande pour plus de performance et de légèreté.</p>
                    <CodeBlock code={`sudo apt update\nsudo apt install docker.io\nsudo systemctl enable --now docker`} />
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-4">Vérifier l'installation</h3>
              <p className="text-slate-400 mb-4">Une fois installé, ouvrez un terminal et exécutez ces commandes :</p>
              <CodeBlock code={`docker --version   # Affiche la version installée\ndocker info        # Informations complètes sur l'environnement (CPU, Mem, Config)\ndocker help        # Liste complète des commandes disponibles\ndocker run hello-world # Télécharge une mini-image et confirme le fonctionnement`} />
            </div>
          </section>

          {/* 3 - Images */}
          <section id="images" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'images' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Layers className="text-[#1D63ED]" /> 3. Les Images</h2>
            </div>
            <p className="text-lg leading-relaxed text-slate-300">
              Une image est un modèle en lecture seule contenant tout le nécessaire pour faire tourner une application (code, dépendances, OS de base). Un conteneur est simplement une instance de cette image.
            </p>

            <div className="pt-6">
              <h3 className="text-xl font-bold text-white mb-2">Docker Hub & Téléchargement</h3>
              <p className="text-slate-400 mb-2 leading-relaxed">
                Le <strong>Docker Hub</strong> est le registre public officiel (des milliers d'images prêtes à l'emploi). Le tag (ex: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-blue-300">:8.0</code>) précise la version. 
                Sans tag, Docker télécharge la version <code className="bg-slate-800 px-1.5 py-0.5 rounded text-blue-300">latest</code> par défaut.
              </p>
              <CodeBlock code={`docker pull nginx\ndocker pull mysql:8.0\ndocker pull node:20`} />
            </div>

            <div className="pt-6">
              <h3 className="text-xl font-bold text-white mb-2">Gestion des images locales</h3>
              <p className="text-slate-400 mb-2">Commandes utiles pour lister, supprimer ou rechercher des images sur votre machine :</p>
              <CodeBlock code={`docker images            # Affiche nom, tag, ID, date et taille\ndocker rmi nginx         # Supprime l'image\ndocker search nginx      # Cherche sur le Docker Hub depuis le terminal`} />
              <p className="text-sm text-slate-500 italic mt-3 flex items-center gap-2">
                <AlertTriangle size={14} className="text-orange-500" />
                Remarque : Une image ne peut pas être supprimée si un conteneur l'utilise encore, même à l'arrêt.
              </p>
            </div>
          </section>

          {/* 4 - Conteneurs */}
          <section id="containers" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'containers' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Terminal className="text-[#1D63ED]" /> 4. Les Conteneurs (Cheat Sheet)</h2>
            </div>
            <p className="text-lg leading-relaxed text-slate-300">
              Le cycle de vie d'un conteneur se gère via des commandes simples. Les options se combinent facilement pour configurer les ports, le nom ou le mode d'exécution interactif.
            </p>

            <div className="bg-slate-900 border border-[#1D63ED]/40 rounded-xl p-6 relative shadow-[0_0_20px_rgba(29,99,237,0.05)] overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-[#1D63ED] text-white px-4 py-1.5 rounded-bl-lg text-[10px] font-bold uppercase tracking-wider shadow-md">
                Variables Actives
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Lancement & Options Combinées</h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Observez la redirection de port ci-dessous :
              </p>

              {/* UX: Schéma de redirection de port dynamique */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 py-5 bg-slate-950/60 rounded-xl my-6 border border-slate-800/80">
                <div className="text-center w-32">
                  <div className="w-14 h-14 bg-slate-800 rounded-lg border border-slate-700 flex items-center justify-center mb-2 mx-auto">
                    <Monitor size={24} className="text-slate-400" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Machine Hôte</span>
                  <div className="text-sm font-mono text-slate-200 mt-1 bg-slate-800 border border-slate-700 px-2 py-1 rounded">Port <span className="text-[#1D63ED] font-bold">{port}</span></div>
                </div>
                <div className="text-slate-500 flex flex-col items-center">
                  <span className="text-[10px] uppercase tracking-widest mb-1">Redirection</span>
                  <ArrowRight size={20} className="text-[#1D63ED] sm:block hidden" />
                  <div className="h-6 w-0.5 bg-[#1D63ED] sm:hidden block my-1"></div>
                </div>
                <div className="text-center w-32">
                  <div className="w-14 h-14 bg-blue-900/20 rounded-lg border border-[#1D63ED]/30 flex items-center justify-center mb-2 mx-auto shadow-[0_0_15px_rgba(29,99,237,0.2)]">
                    <Box size={24} className="text-[#1D63ED]" />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Conteneur ({containerName || 'monsite'})</span>
                  <div className="text-sm font-mono text-slate-200 mt-1 bg-emerald-950 border border-emerald-900 px-2 py-1 rounded">Port <span className="text-emerald-400 font-bold">80</span></div>
                </div>
              </div>
              
              <CodeBlock code={`docker run -d -p ${port}:80 --name ${containerName || 'monsite'} nginx`} />
              
              <ul className="text-sm text-slate-300 space-y-3 mt-6 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#1D63ED] mt-0.5">•</span>
                  <span><code className="text-[#1D63ED] bg-blue-900/20 px-1.5 py-0.5 rounded mr-1">-d</code> démarre en arrière-plan (detached)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1D63ED] mt-0.5">•</span>
                  <span><code className="text-[#1D63ED] bg-blue-900/20 px-1.5 py-0.5 rounded mr-1">-p {port}:80</code> redirige le port {port} hôte vers 80 conteneur</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#1D63ED] mt-0.5">•</span>
                  <span><code className="text-[#1D63ED] bg-blue-900/20 px-1.5 py-0.5 rounded mr-1">--name {containerName || 'monsite'}</code> attribue un nom au conteneur</span>
                </li>
              </ul>

              <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold">Mode Interactif</p>
                <CodeBlock code={`docker run -it ubuntu bash`} />
                <p className="text-sm text-slate-300 mt-2 flex items-center gap-2"><Info size={16} className="text-[#1D63ED]"/> L'option <code className="text-[#1D63ED]">-it</code> démarre le conteneur en mode interactif avec un terminal, vous permettant de taper des commandes directement à l'intérieur.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                <h4 className="font-bold text-white mb-4 flex items-center gap-2"><FileSearch size={18} className="text-slate-400"/> État & Inspection</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Lister les conteneurs en cours :</p>
                    <CodeBlock code={`docker ps`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Lister TOUS les conteneurs (-a) :</p>
                    <CodeBlock code={`docker ps -a`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Suivre les logs en temps réel :</p>
                    <CodeBlock code={`docker logs -f ${containerName || 'monsite'}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Configuration complète en JSON :</p>
                    <CodeBlock code={`docker inspect ${containerName || 'monsite'}`} />
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                <h4 className="font-bold text-white mb-4 flex items-center gap-2"><AlertTriangle size={18} className="text-orange-400"/> Arrêt & Suppression</h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Arrêter proprement le conteneur :</p>
                    <CodeBlock code={`docker stop ${containerName || 'monsite'}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Forcer l'arrêt immédiat :</p>
                    <CodeBlock code={`docker kill ${containerName || 'monsite'}`} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Forcer arrêt et suppression (1 cde) :</p>
                    <CodeBlock code={`docker rm -f ${containerName || 'monsite'}`} />
                  </div>
                  <div className="pt-2 border-t border-slate-800">
                    <p className="text-xs text-slate-500 mb-1">Ouvrir un terminal dans un conteneur actif :</p>
                    <CodeBlock code={`docker exec -it ${containerName || 'monsite'} bash`} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5 - Dockerfile */}
          <section id="dockerfile" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'dockerfile' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><FileText className="text-[#1D63ED]" /> 5. Le Dockerfile Interactif</h2>
            </div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Un <strong>Dockerfile</strong> est un fichier texte qui décrit, étape par étape, comment construire une image personnalisée. Il permet de ne plus dépendre uniquement des images génériques et de packager votre propre application.
            </p>

            <div className="grid lg:grid-cols-12 gap-8 mt-8">
              <div className="lg:col-span-8 bg-[#1e1e1e] rounded-xl border border-slate-700 font-mono text-sm shadow-2xl p-5 relative overflow-visible">
                <div className="text-slate-500 mb-6 border-b border-slate-800 pb-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="ml-4 text-xs tracking-wider uppercase text-slate-400">Dockerfile Complet</span>
                </div>
                
                <div className="space-y-1 relative">
                  {[
                    { cmd: 'FROM', arg: 'node:20', color: 'text-green-400', desc: "Image de base utilisée comme point de départ. Placer en haut pour profiter du cache." },
                    { cmd: 'ARG', arg: 'VERSION=1.0', color: 'text-purple-300', desc: "Variable utilisable UNIQUEMENT pendant le build (construction de l'image)." },
                    { cmd: 'ENV', arg: 'NODE_ENV=production', color: 'text-purple-400', desc: "Définit une variable d'environnement persistante, disponible une fois le conteneur lancé." },
                    { cmd: 'WORKDIR', arg: '/app', color: 'text-yellow-300', desc: "Définit le répertoire de travail à l'intérieur du conteneur pour les commandes suivantes." },
                    { cmd: 'COPY', arg: '. .', color: 'text-slate-300', desc: "Copie les fichiers locaux vers le conteneur." },
                    { cmd: 'ADD', arg: 'https://cdn.com/file.tar /app', color: 'text-slate-400', desc: "Similaire à COPY, mais supporte les URLs et extrait automatiquement les archives compressées (tar)." },
                    { cmd: 'RUN', arg: 'npm install', color: 'text-slate-300', desc: "Exécute une commande pendant la construction. Regroupez-les avec '&&' pour limiter les couches." },
                    { cmd: 'EXPOSE', arg: '3000', color: 'text-orange-400', desc: "Indique le port sur lequel l'app écoute. Sert principalement de documentation." },
                    { cmd: 'CMD', arg: '["npm", "start"]', color: 'text-slate-300', desc: "Commande par défaut au lancement. Surchargeable facilement via 'docker run image cmd'." },
                    { cmd: 'ENTRYPOINT', arg: '["node", "index.js"]', color: 'text-cyan-400', desc: "Similaire à CMD, mais non surchargeable facilement. Force l'exécution de cet exécutable." }
                  ].map((line, idx) => (
                    <div key={idx} className="group relative cursor-pointer hover:bg-slate-800/80 p-2 rounded transition-all duration-200">
                      <span className="text-[#569CD6] font-bold inline-block w-24">{line.cmd}</span> 
                      <span className={line.color}>{line.arg}</span>
                      
                      {/* Tooltip on hover */}
                      <div className="absolute left-0 bottom-full mb-2 w-[calc(100%+2rem)] lg:w-72 lg:left-full lg:bottom-auto lg:top-0 lg:ml-4 bg-slate-800 border border-slate-600 text-slate-200 text-xs p-3 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                        <strong className="text-[#569CD6] block mb-1">{line.cmd}</strong>
                        {line.desc}
                        <div className="hidden lg:block absolute top-3 -left-1.5 w-3 h-3 bg-slate-800 border-l border-b border-slate-600 transform rotate-45"></div>
                        <div className="lg:hidden absolute -bottom-1.5 left-10 w-3 h-3 bg-slate-800 border-r border-b border-slate-600 transform rotate-45"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-4 flex flex-col justify-center space-y-6 mt-8 lg:mt-0">
                <Alert type="info">
                  <span className="hidden lg:inline">Survolez chaque instruction du Dockerfile à gauche pour lire son explication technique.</span>
                  <span className="lg:hidden">Touchez chaque instruction au-dessus pour lire son explication technique.</span>
                </Alert>
                
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <h4 className="font-bold text-white mb-3 text-lg">Construire l'image</h4>
                  <CodeBlock code={`docker build -t monapp:1.0 .`} />
                  <ul className="text-sm text-slate-400 mt-4 space-y-2 list-disc ml-4 marker:text-slate-600">
                    <li><code className="text-[#1D63ED] bg-blue-900/20 px-1 rounded">-t</code> attribue un nom et un tag (<code className="text-slate-300">1.0</code>).</li>
                    <li>Le point final (<code className="text-[#1D63ED] bg-blue-900/20 px-1 rounded">.</code>) indique que le Dockerfile se trouve dans le répertoire courant.</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-800">
              <h4 className="font-bold text-white mb-4">Bonnes Pratiques .dockerignore</h4>
              <p className="text-slate-400 text-sm mb-3">Utilisez un fichier <code className="bg-slate-800 px-1 rounded text-slate-300">.dockerignore</code> pour exclure les dossiers lourds ou sensibles lors du <code>COPY</code>.</p>
              <CodeBlock code={`# Exemple .dockerignore\nnode_modules\n.git\n.env`} />
            </div>
          </section>

          {/* 6 - Volumes */}
          <section id="volumes" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'volumes' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><HardDrive className="text-[#1D63ED]" /> 6. Les Volumes</h2>
            </div>
            <p className="text-lg text-slate-300 leading-relaxed">
              Toutes les données écrites dans un conteneur sont perdues à sa suppression. <strong>Les volumes permettent de persister ces données</strong> en dehors du cycle de vie du conteneur.
            </p>

            {/* UX Schema Volumes */}
            <div className="flex flex-col lg:flex-row gap-8 py-8 items-center justify-center">
              {/* Bind Mount Schema */}
              <div className="flex-1 w-full bg-slate-900/50 p-6 rounded-xl border border-purple-500/30">
                <h4 className="text-purple-400 font-bold mb-4 text-center text-sm uppercase tracking-wider">Bind Mount (Dév)</h4>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-center p-3 bg-slate-800 rounded border border-slate-700 w-28">
                    <FolderSync className="mx-auto mb-2 text-slate-400" size={24}/>
                    <span className="block text-xs">Mac/PC<br/>/mon-projet</span>
                  </div>
                  <div className="text-purple-500 flex flex-col items-center">
                    <span className="text-[10px] mb-1">Miroir Direct</span>
                    <ArrowRight className="animate-pulse" />
                  </div>
                  <div className="text-center p-3 bg-purple-950/30 rounded border border-purple-900 w-28">
                    <Box className="mx-auto mb-2 text-purple-400" size={24}/>
                    <span className="block text-xs">Conteneur<br/>/app</span>
                  </div>
                </div>
              </div>
              
              {/* Named Volume Schema */}
              <div className="flex-1 w-full bg-slate-900/50 p-6 rounded-xl border border-emerald-500/30">
                <h4 className="text-emerald-400 font-bold mb-4 text-center text-sm uppercase tracking-wider">Volume Nommé (Prod)</h4>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-center p-3 bg-slate-800 rounded border border-emerald-900/50 w-28">
                    <Database className="mx-auto mb-2 text-emerald-500" size={24}/>
                    <span className="block text-xs">Zone Docker<br/>mysql-data</span>
                  </div>
                  <div className="text-emerald-500 flex flex-col items-center">
                    <span className="text-[10px] mb-1">Géré par Docker</span>
                    <ArrowRight />
                  </div>
                  <div className="text-center p-3 bg-emerald-950/30 rounded border border-emerald-900 w-28">
                    <Box className="mx-auto mb-2 text-emerald-400" size={24}/>
                    <span className="block text-xs">Conteneur<br/>/var/lib/mysql</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="bg-slate-900 border-l-4 border-purple-500 p-6 rounded-r-xl shadow-md">
                <h3 className="font-bold text-white mb-2 text-lg">Bind Mount</h3>
                <p className="text-sm text-slate-400 mb-4 h-12">Monter un dossier de la machine hôte. Pratique en développement pour refléter les modifications en temps réel.</p>
                <CodeBlock code={`docker run -v /chemin/hote:/conteneur nginx`} />
              </div>
              
              <div className="bg-slate-900 border-l-4 border-emerald-500 p-6 rounded-r-xl shadow-md">
                <h3 className="font-bold text-white mb-2 text-lg">Volume Nommé</h3>
                <p className="text-sm text-slate-400 mb-4 h-12">Géré entièrement par Docker. Recommandé en production, notamment pour les bases de données.</p>
                <CodeBlock code={`docker run -v monvolume:/var/lib/mysql mysql`} />
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-bold text-white mb-4 text-xl flex items-center gap-2">
                <Database className="text-[#1D63ED]" /> Cas Pratique : BDD MySQL Persistante
              </h4>
              <p className="text-slate-400 text-sm mb-4">Voici la commande complète combinant options, variables d'environnement (mots de passe) et volume persistant.</p>
              <CodeBlock code={`docker run -d \\
  --name mysql-db \\
  -e MYSQL_ROOT_PASSWORD=secret \\
  -e MYSQL_DATABASE=mabase \\
  -v mysql-data:/var/lib/mysql \\
  -p 3306:3306 \\
  mysql:8.0`} />
              <p className="text-sm text-slate-400 mt-2">Les données survivent à la destruction du conteneur. Un nouveau <code className="text-[#1D63ED]">run</code> avec ce même volume restaurera l'état précédent.</p>
            </div>

            <div className="pt-8">
              <h4 className="font-bold text-white mb-4 text-lg">Commandes utiles</h4>
              <CodeBlock code={`docker volume create monvolume     # Crée un volume\ndocker volume ls                   # Liste tous les volumes\ndocker volume inspect monvolume    # Détails d'un volume\ndocker volume rm monvolume         # Supprime un volume\ndocker volume prune                # Nettoie les volumes non utilisés`} />
              <Alert type="warning">
                Un volume peut être partagé entre plusieurs conteneurs simultanément. Cette pratique doit être utilisée avec précaution pour éviter les conflits d'écriture.
              </Alert>
            </div>
          </section>

          {/* 7 - Réseaux */}
          <section id="network" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'network' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Network className="text-[#1D63ED]" /> 7. Le Réseau</h2>
            </div>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Par défaut, chaque conteneur est totalement isolé. Docker gère des réseaux virtuels pour permettre aux conteneurs de communiquer entre eux, ou avec l'extérieur.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center hover:border-[#1D63ED]/50 transition-colors">
                <strong className="text-blue-400 block mb-1">bridge</strong>
                <span className="text-xs text-slate-400">Réseau par défaut. IP interne.</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center hover:border-[#1D63ED]/50 transition-colors">
                <strong className="text-blue-400 block mb-1">host</strong>
                <span className="text-xs text-slate-400">Partage direct du réseau hôte.</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center hover:border-[#1D63ED]/50 transition-colors">
                <strong className="text-blue-400 block mb-1">none</strong>
                <span className="text-xs text-slate-400">Isolement total. Sans interface.</span>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-center hover:border-[#1D63ED]/50 transition-colors">
                <strong className="text-blue-400 block mb-1">overlay</strong>
                <span className="text-xs text-slate-400">Multi-hôtes, pour Docker Swarm.</span>
              </div>
            </div>

            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
              <h4 className="font-bold text-white mb-2 text-lg">Créer un réseau personnalisé</h4>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Le réseau <code className="text-slate-300">bridge</code> par défaut ne supporte pas la résolution de noms (DNS) entre conteneurs. 
                Si vous créez votre propre réseau, <strong>les conteneurs se trouveront grâce à leur nom</strong> sans connaître leur IP.
              </p>
              
              <CodeBlock code={`# 1. Création du réseau\ndocker network create monreseau\n\n# 2. On connecte l'app web au réseau au démarrage\ndocker run -d --name app --network monreseau monapp:1.0\n\n# 3. On connecte la base de données au réseau\ndocker run -d --name db --network monreseau mysql:8.0`} />
              
              <p className="text-sm text-slate-400 mt-4">
                Dans cet exemple, depuis le conteneur <code className="text-white">app</code>, il est possible d'atteindre la base de données directement avec le nom d'hôte <code className="text-emerald-400 bg-emerald-400/10 px-1 rounded">db</code>.
              </p>
            </div>
            
            <div className="mt-8">
               <h4 className="font-bold text-white mb-3">Commandes dynamiques</h4>
               <CodeBlock code={`docker network ls                      # Liste les réseaux\ndocker network inspect monreseau       # Détails d'un réseau\n\ndocker network connect monreseau app   # Connecte un conteneur à chaud\ndocker network disconnect monreseau app # Déconnecte un conteneur\n\ndocker network rm monreseau            # Supprime un réseau`} />
            </div>
          </section>

          {/* 8 - Docker Compose */}
          <section id="compose" className={`animate-in fade-in slide-in-from-bottom-4 duration-500 ${activeMenu !== 'compose' ? 'hidden' : 'space-y-6 block'}`}>
            <div className="border-b border-slate-800 pb-4 mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3"><Server className="text-[#1D63ED]" /> 8. Docker Compose</h2>
            </div>
            <p className="text-lg leading-relaxed text-slate-300">
              C'est le chef d'orchestre. Il permet de définir et de gérer l'intégralité d'un environnement multi-conteneurs en une seule fois.
            </p>

            <Alert type="info">
              <strong>Docker Compose</strong> utilise un seul fichier de configuration déclaratif : <code className="font-bold text-white bg-blue-900/30 px-1.5 py-0.5 rounded">docker-compose.yml</code>. <br/><br/>
              Plutôt que d'enchaîner des <code>docker run</code> complexes, tout est écrit ici.
            </Alert>

            <div className="grid lg:grid-cols-2 gap-8 mt-8">
              <div>
                <h4 className="font-bold text-white mb-4 text-lg">Exemple complet</h4>
                <div className="relative">
                  <CodeBlock language="yaml" code={`services:
  app:
    build: .
    ports:
      - "8080:3000"
    volumes:
      - .:/app
    environment:
      - NODE_ENV=development
    depends_on:
      - db
    restart: always

  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_DATABASE: mabase
    volumes:
      - mysql-data:/var/lib/mysql
    restart: on-failure

volumes:
  mysql-data:`} />
                </div>
                
                <div className="mt-4 bg-slate-900 p-4 rounded border border-slate-800 text-sm">
                  <h5 className="font-bold text-white mb-2 flex items-center gap-2"><RefreshCw size={14} className="text-[#1D63ED]"/> Clé 'restart'</h5>
                  <p className="text-slate-400">Définit la politique de redémarrage. <code className="text-white">always</code> (redémarre toujours le conteneur s'il s'arrête), <code className="text-white">on-failure</code> (seulement en cas de crash).</p>
                </div>
              </div>
              
              <div className="flex flex-col space-y-6">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-lg">
                   <h4 className="font-bold text-white mb-6 text-lg flex items-center gap-2">
                     <Terminal size={20} className="text-[#1D63ED]" /> Commandes essentielles
                   </h4>
                   <ul className="space-y-4 text-sm font-mono">
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-800 pb-3 gap-2">
                       <span className="text-green-400 font-bold bg-green-400/10 px-2 py-1 rounded inline-block">docker compose up -d</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Démarre tout en arrière-plan</span>
                     </li>
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-800 pb-3 gap-2">
                       <span className="text-red-400 font-bold bg-red-400/10 px-2 py-1 rounded inline-block">docker compose down</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Arrête et supprime les conteneurs</span>
                     </li>
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-800 pb-3 gap-2">
                       <span className="text-orange-400 font-bold bg-orange-400/10 px-2 py-1 rounded inline-block">docker compose down -v</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Idem + supprime les volumes</span>
                     </li>
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-800 pb-3 gap-2">
                       <span className="text-blue-400 font-bold bg-blue-400/10 px-2 py-1 rounded inline-block">docker compose ps</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Affiche l'état des services</span>
                     </li>
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-slate-800 pb-3 gap-2">
                       <span className="text-purple-400 font-bold bg-purple-400/10 px-2 py-1 rounded inline-block">docker compose build</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Reconstruit les images locales</span>
                     </li>
                     <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                       <span className="text-slate-300 font-bold bg-slate-800 px-2 py-1 rounded inline-block">docker compose logs -f</span> 
                       <span className="text-slate-400 font-sans sm:text-right">Suit les logs de tous les services</span>
                     </li>
                   </ul>
                </div>
                
                <div className="bg-[#1D63ED]/10 border border-[#1D63ED]/30 p-5 rounded-xl">
                  <h5 className="font-bold text-[#1D63ED] mb-2 text-sm flex items-center gap-2"><Check size={16}/> Magie réseau & Nommage</h5>
                  <p className="text-sm text-slate-300">
                    Docker Compose crée automatiquement un réseau partagé pour tous les services déclarés. Les services peuvent donc se joindre par leur nom (ex: <code className="font-bold">app</code>, <code className="font-bold">db</code>) sans configuration réseau supplémentaire.
                  </p>
                </div>
              </div>
            </div>
          </section>

          </div>
        </main>
      </div>
    </div>
  );
}