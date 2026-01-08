import React, { useState, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { IMAGES } from './constants';

// --- Components ---

const SidebarItem = ({ icon, label, to, active }: { icon: string, label: string, to: string, active?: boolean }) => {
    return (
        <Link to={to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${active ? 'bg-primary/10 text-primary dark:text-white dark:bg-primary/20' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
            <span className={`material-symbols-outlined ${active ? 'text-primary fill-current material-symbols-fill' : 'text-slate-500 dark:text-slate-400 group-hover:text-primary'}`}>{icon}</span>
            <p className={`text-sm ${active ? 'font-bold' : 'font-medium'}`}>{label}</p>
        </Link>
    );
};

const Layout = ({ children }: { children?: React.ReactNode }) => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Sidebar */}
            <aside className={`${mobileMenuOpen ? 'flex' : 'hidden'} md:flex w-64 flex-col h-full bg-white dark:bg-[#1e293b] border-r border-[#e7edf3] dark:border-gray-700 shrink-0 z-20 absolute md:relative`}>
                <div className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="flex items-center justify-center size-10 bg-primary/10 rounded-xl text-primary">
                            <span className="material-symbols-outlined">school</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-lg font-bold leading-tight dark:text-white">RaioX da Rede</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Gestão Escolar</p>
                        </div>
                    </div>
                    <nav className="flex flex-col gap-2 overflow-y-auto pr-2">
                        <SidebarItem icon="dashboard" label="Dashboard" to="/dashboard" active={isActive('/dashboard')} />
                        <SidebarItem icon="school" label="Escolas" to="/schools" active={isActive('/schools')} />
                        <SidebarItem icon="content_paste" label="Censo" to="/censo" active={isActive('/censo')} />
                        <SidebarItem icon="group" label="Profissionais" to="/professionals" active={isActive('/professionals')} />
                        <SidebarItem icon="manage_accounts" label="Usuários" to="/users" active={isActive('/users')} />
                        <SidebarItem icon="grid_view" label="Módulos" to="/modules" active={isActive('/modules')} />
                        <SidebarItem icon="admin_panel_settings" label="Perfis" to="/profiles" active={isActive('/profiles')} />
                        <div className="my-4 border-t border-slate-100 dark:border-gray-700"></div>
                        <SidebarItem icon="upload_file" label="Importar Dados" to="/import" active={isActive('/import')} />
                    </nav>
                    <div className="mt-auto pt-6 border-t border-[#e7edf3] dark:border-gray-700">
                        <div className="flex items-center gap-3">
                            <div className="bg-center bg-no-repeat bg-cover rounded-full size-9 border border-gray-200" style={{ backgroundImage: `url("${IMAGES.AVATAR_ADMIN_USER}")` }}></div>
                            <div className="flex flex-col overflow-hidden">
                                <p className="text-sm font-semibold truncate dark:text-white">Roberto Silva</p>
                                <p className="text-xs text-slate-500 truncate">roberto@raiox.edu.br</p>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Header Mobile */}
                <header className="md:hidden h-16 flex items-center justify-between px-6 bg-white dark:bg-[#1e293b] border-b border-[#e7edf3] dark:border-gray-700 shrink-0 z-10">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 -ml-2 text-slate-600 dark:text-slate-300">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                        <h2 className="text-lg font-bold dark:text-white">RaioX</h2>
                    </div>
                    <div className="size-8 rounded-full bg-cover" style={{ backgroundImage: `url("${IMAGES.AVATAR_ADMIN_USER}")` }}></div>
                </header>

                <div className="flex-1 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

// --- Pages ---

// 1. Login Page
const Login = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col justify-center items-center p-4 selection:bg-primary/20 selection:text-primary">
            <main className="w-full max-w-[440px] flex flex-col items-center animate-fade-in-up">
                <div className="mb-8 flex flex-col items-center gap-4">
                    <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary p-3 shadow-sm">
                        <svg className="w-full h-full text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7375 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight text-center text-slate-900 dark:text-white">RaioX da Rede</h2>
                </div>
                <div className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold mb-2 tracking-tight">Bem-vindo de volta</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Acesse sua conta para gerenciar os dados escolares e acompanhar o censo.</p>
                    </div>
                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/dashboard'); }}>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-200" htmlFor="email">E-mail</label>
                            <div className="relative group">
                                <input className="form-input w-full rounded-lg border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 h-12 px-4 transition-all" id="email" placeholder="exemplo@escola.gov.br" required type="email" />
                                <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none group-focus-within:text-primary transition-colors">mail</span>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200" htmlFor="password">Senha</label>
                                <Link to="/recover" className="text-sm font-medium text-primary hover:text-blue-500 transition-colors focus:outline-none focus:underline">Esqueci a Senha</Link>
                            </div>
                            <div className="relative group">
                                <input className="form-input w-full rounded-lg border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500 h-12 pl-4 pr-12 transition-all" id="password" placeholder="Digite sua senha" required type="password" />
                                <button className="absolute right-0 top-0 h-full px-3 text-slate-400 hover:text-primary transition-colors flex items-center rounded-r-lg focus:outline-none focus:text-primary" type="button">
                                    <span className="material-symbols-outlined">visibility</span>
                                </button>
                            </div>
                        </div>
                        <button className="w-full bg-primary hover:bg-blue-600 active:bg-blue-700 text-white font-bold h-12 rounded-lg transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 focus:ring-2 focus:ring-offset-2 focus:ring-primary" type="submit">
                            <span>Entrar</span>
                            <span className="material-symbols-outlined text-[20px]">login</span>
                        </button>
                    </form>
                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 text-center">
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Ainda não tem acesso?
                            <Link to="/register" className="text-primary font-bold hover:underline ml-1 focus:outline-none focus:underline">Criar Conta</Link>
                        </p>
                    </div>
                </div>
                <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-600">
                    Versão 2.4.0 • Secretaria de Educação
                </p>
            </main>
        </div>
    );
};

// 2. Dashboard Page
const Dashboard = () => {
    return (
        <div className="p-4 lg:p-8 mx-auto max-w-7xl flex flex-col gap-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white lg:text-3xl">Painel do Censo 2024</h2>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">Visão geral do progresso em tempo real.</p>
                </div>
                <div className="flex w-full sm:w-auto items-center gap-3">
                    <button className="flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white shadow hover:bg-primary/90 transition">
                        <span className="material-symbols-outlined text-lg">download</span>
                        <span className="hidden sm:inline">Exportar</span>
                    </button>
                </div>
            </div>

             {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { title: "Total de Escolas", value: "1,240", sub: "+12 novas esta semana", icon: "domain", color: "text-primary", subColor: "text-green-600" },
                    { title: "Alunos Recenseados", value: "45,200", sub: "+540 hoje", icon: "school", color: "text-blue-500", subColor: "text-green-600" },
                    { title: "Pendências", value: "120", sub: "Requer atenção imediata", icon: "warning", color: "text-orange-500", subColor: "text-orange-600" },
                    { title: "Taxa de Conclusão", value: "68%", sub: "+5% vs. ontem", icon: "check_circle", color: "text-green-500", subColor: "text-green-600" },
                ].map((stat, idx) => (
                    <div key={idx} className="flex flex-col gap-1 rounded-xl bg-white dark:bg-surface-dark p-5 shadow-sm ring-1 ring-gray-100 dark:ring-gray-800">
                        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                            <span className={`material-symbols-outlined ${stat.color}`}>{stat.icon}</span>
                            <span className="text-sm font-medium">{stat.title}</span>
                        </div>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</span>
                        </div>
                        <span className={`text-xs font-medium ${stat.subColor}`}>{stat.sub}</span>
                    </div>
                ))}
            </div>

            {/* Progress & Charts */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 rounded-xl bg-white dark:bg-surface-dark p-6 shadow-sm ring-1 ring-gray-100 dark:ring-gray-800">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Progresso Geral do Censo</h3>
                    </div>
                    <div className="mb-8">
                        <div className="mb-2 flex justify-between text-sm">
                            <span className="font-medium text-slate-500 dark:text-slate-400">Concluído</span>
                            <span className="font-bold text-slate-900 dark:text-white">68%</span>
                        </div>
                        <div className="h-4 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: '68%' }}></div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                        {[
                           { label: "Zona Norte", val: 85, color: "bg-green-500" },
                           { label: "Zona Sul", val: 45, color: "bg-yellow-400" },
                           { label: "Zona Leste", val: 62, color: "bg-primary" }
                        ].map((z, i) => (
                            <div key={i}>
                                <p className="mb-2 text-sm font-medium text-slate-900 dark:text-white">{z.label}</p>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                                        <div className={`h-full rounded-full ${z.color}`} style={{ width: `${z.val}%` }}></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{z.val}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-surface-dark p-6 shadow-sm ring-1 ring-gray-100 dark:ring-gray-800 flex flex-col">
                    <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">Matrículas por Nível</h3>
                    <div className="flex flex-1 items-end justify-between gap-2">
                         {[40, 85, 65, 50].map((h, i) => (
                            <div key={i} className="flex w-12 flex-col items-center gap-2 group">
                                <div className="relative w-full rounded-t bg-primary/20 h-32 group-hover:bg-primary/30 transition-all">
                                    <div className="absolute bottom-0 w-full rounded-t bg-primary transition-all group-hover:bg-primary/90" style={{ height: `${h}%` }}></div>
                                </div>
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {['Infantil', 'Fund. I', 'Fund. II', 'Médio'][i]}
                                </span>
                            </div>
                         ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// 3. Censo Form Step 1
const CensoStep1 = () => {
    const navigate = useNavigate();
    return (
        <div className="max-w-2xl mx-auto space-y-6 p-4">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-primary">Passo 1 de 4</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">25% Completo</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: '25%' }}></div>
                </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
                <div className="border-b border-slate-200 dark:border-gray-700 px-6 py-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <div className="flex items-center space-x-2">
                        <span className="material-icons-outlined text-primary">badge</span>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Identificação da Unidade</h2>
                    </div>
                </div>
                <div className="p-6 space-y-6">
                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nome da Escola</label>
                        <input className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-11 px-3" type="text" defaultValue="Escola Municipal Futuro Brilhante" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Código INEP</label>
                            <input className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 cursor-not-allowed h-11 px-3" readOnly type="text" defaultValue="12345678" />
                        </div>
                         <div className="space-y-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">CNPJ</label>
                            <input className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-11 px-3" type="text" placeholder="00.000.000/0000-00" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                 <button onClick={() => navigate('/censo/step2')} className="bg-primary hover:bg-primary-hover text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition-colors flex items-center text-sm">
                    Próxima Etapa
                    <span className="material-icons-outlined text-base ml-2">arrow_forward</span>
                </button>
            </div>
        </div>
    );
}

// 4. Censo Form Step 2
const CensoStep2 = () => {
    const navigate = useNavigate();
    return (
        <div className="max-w-2xl mx-auto space-y-6 p-4">
            <div className="bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-primary">Passo 2 de 4</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">50% Completo</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: '50%' }}></div>
                </div>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-gray-700 overflow-hidden">
                <div className="border-b border-slate-200 dark:border-gray-700 px-6 py-4 bg-slate-50/50 dark:bg-slate-800/50">
                    <div className="flex items-center space-x-2">
                        <span className="material-icons-outlined text-primary">apartment</span>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">Infraestrutura Física</h2>
                    </div>
                </div>
                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Localização</label>
                            <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-11 px-3">
                                <option>Urbana</option>
                                <option>Rural</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tipo de Prédio</label>
                            <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-11 px-3">
                                <option>Próprio</option>
                                <option>Alugado</option>
                                <option>Cedido</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Recursos Disponíveis</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {['Água Potável', 'Energia Elétrica', 'Esgoto Sanitário', 'Coleta de Lixo', 'Internet Banda Larga', 'Biblioteca', 'Cozinha', 'Laboratório de Informática'].map((item) => (
                                <label key={item} className="flex items-center space-x-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors">
                                    <input type="checkbox" className="form-checkbox h-5 w-5 text-primary rounded border-gray-300 focus:ring-primary" />
                                    <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Número de Salas de Aula</label>
                        <input className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white h-11 px-3" type="number" placeholder="0" />
                    </div>
                </div>
            </div>

            <div className="flex justify-between pt-4">
                <button onClick={() => navigate('/censo/step1')} className="text-slate-600 dark:text-slate-400 font-semibold py-2.5 px-6 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                    Voltar
                </button>
                 <button onClick={() => alert("Próximos passos em desenvolvimento!")} className="bg-primary hover:bg-primary-hover text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition-colors flex items-center text-sm">
                    Próxima Etapa
                    <span className="material-icons-outlined text-base ml-2">arrow_forward</span>
                </button>
            </div>
        </div>
    );
}

// 5. Schools List Page
const Schools = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const schools = [
        { id: 1, name: "Escola Municipal Futuro Brilhante", inep: "12345678", principal: "Mariana Costa", status: "Ativa", students: 450 },
        { id: 2, name: "C.E.I. Pequenos Passos", inep: "87654321", principal: "Carlos Souza", status: "Ativa", students: 120 },
        { id: 3, name: "Escola Estadual Dom Pedro II", inep: "11223344", principal: "Fernanda Lima", status: "Pendente", students: 890 },
        { id: 4, name: "Escola Rural Caminho do Saber", inep: "55667788", principal: "João Pedro", status: "Inativa", students: 60 },
    ];

    return (
        <div className="p-4 lg:p-8 mx-auto max-w-7xl flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Escolas da Rede</h2>
                    <p className="text-slate-500 dark:text-slate-400">Gerencie as unidades escolares cadastradas.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm transition-all">
                    <span className="material-symbols-outlined">add</span>
                    Nova Escola
                </button>
            </div>

            <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-3 text-slate-400">search</span>
                <input type="text" placeholder="Buscar por nome, INEP ou diretor..." className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {schools.map((school) => (
                    <div key={school.id} className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">school</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${school.status === 'Ativa' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : school.status === 'Pendente' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                                {school.status}
                            </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">{school.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">INEP: {school.inep}</p>
                        
                        <div className="space-y-2 border-t border-slate-100 dark:border-slate-700 pt-4">
                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[18px] text-slate-400">person</span>
                                <span className="truncate">{school.principal}</span>
                            </div>
                             <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                                <span className="material-symbols-outlined text-[18px] text-slate-400">groups</span>
                                <span>{school.students} Alunos</span>
                            </div>
                        </div>
                        
                        <button className="w-full mt-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg transition-colors">
                            Ver Detalhes
                        </button>
                    </div>
                ))}
            </div>

            {/* Modal for New School */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl max-w-2xl w-full p-6 animate-scale-up overflow-y-auto max-h-[90vh]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Cadastrar Nova Escola</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="col-span-full">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome da Unidade Escolar</label>
                                    <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Código INEP</label>
                                    <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" placeholder="Ex: 12345678" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Diretor(a)</label>
                                    <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Telefone</label>
                                    <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" placeholder="(00) 00000-0000" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">E-mail</label>
                                    <input type="email" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipo de Ensino</label>
                                    <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2">
                                        <option>Ensino Fundamental</option>
                                        <option>Educação Infantil</option>
                                        <option>Ensino Médio</option>
                                        <option>EJA</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Zona</label>
                                    <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2">
                                        <option>Urbana</option>
                                        <option>Rural</option>
                                    </select>
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors">Salvar Escola</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// 6. Professionals Page
const Professionals = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const professionalsData = [
        { id: 1, name: "Ana Clara Silva", role: "Professora - Matemática", school: "Escola Mun. Futuro Brilhante", avatar: IMAGES.AVATAR_FEMALE_1 },
        { id: 2, name: "Roberto Mendes", role: "Diretor", school: "C.E.I. Pequenos Passos", avatar: IMAGES.AVATAR_MALE_TEACHER },
        { id: 3, name: "Juliana Paes", role: "Coordenadora", school: "Escola Estadual Dom Pedro II", avatar: IMAGES.AVATAR_FEMALE_2 },
        { id: 4, name: "Marcos Oliveira", role: "Professor - História", school: "Escola Mun. Futuro Brilhante", avatar: IMAGES.AVATAR_MAN_GLASSES },
        { id: 5, name: "Carla Dias", role: "Secretária", school: "Escola Rural Caminho do Saber", avatar: IMAGES.AVATAR_FEMALE_3 },
        { id: 6, name: "Paulo Santos", role: "Merendeiro", school: "C.E.I. Pequenos Passos", avatar: IMAGES.AVATAR_MALE_3 },
    ];

    const filteredProfessionals = professionalsData.filter(prof => 
        prof.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        prof.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-4 lg:p-8 mx-auto max-w-7xl flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Profissionais</h2>
                    <p className="text-slate-500 dark:text-slate-400">Quadro de funcionários da rede de ensino.</p>
                </div>
                <div className="flex gap-2">
                     <button className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                        <span className="material-symbols-outlined">filter_list</span>
                        Filtros
                    </button>
                    <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm transition-all">
                        <span className="material-symbols-outlined">person_add</span>
                        Novo
                    </button>
                </div>
            </div>

            <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-3 text-slate-400">search</span>
                <input 
                    type="text" 
                    placeholder="Buscar profissional por nome ou cargo..." 
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Profissional</th>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Cargo / Função</th>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Lotação</th>
                                <th className="px-6 py-4 text-right font-semibold text-slate-700 dark:text-slate-300">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {filteredProfessionals.map((prof) => (
                                <tr key={prof.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={prof.avatar} alt={prof.name} className="size-10 rounded-full object-cover border border-slate-200 dark:border-slate-600" />
                                            <div>
                                                <p className="font-semibold text-slate-900 dark:text-white">{prof.name}</p>
                                                <p className="text-xs text-slate-500">CPF: ***.456.789-**</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                                            {prof.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{prof.school}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">more_vert</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                    <span>Mostrando {filteredProfessionals.length} resultados</span>
                </div>
            </div>

            {/* Modal for Creating Professional */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl max-w-md w-full p-6 animate-scale-up">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Novo Profissional</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome Completo</label>
                                <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">CPF</label>
                                <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" placeholder="000.000.000-00" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cargo</label>
                                <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2">
                                    <option>Selecione um cargo...</option>
                                    <option>Professor</option>
                                    <option>Diretor</option>
                                    <option>Coordenador</option>
                                    <option>Secretário</option>
                                    <option>Apoio</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Lotação (Escola)</label>
                                <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2">
                                    <option>Selecione uma escola...</option>
                                    <option>Escola Municipal Futuro Brilhante</option>
                                    <option>C.E.I. Pequenos Passos</option>
                                    <option>Escola Estadual Dom Pedro II</option>
                                </select>
                            </div>
                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// 7. Users Page (Changed to Table)
const Users = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const users = [
        { id: 1, name: "Roberto Silva", email: "roberto@raiox.edu.br", role: "Administrador Geral", avatar: IMAGES.AVATAR_ADMIN_USER, status: "Ativo" },
        { id: 2, name: "Mariana Costa", email: "mariana.costa@escola.gov", role: "Gestor Escolar", avatar: IMAGES.AVATAR_FEMALE_1, status: "Ativo" },
        { id: 3, name: "Carlos Souza", email: "carlos.souza@escola.gov", role: "Gestor Escolar", avatar: IMAGES.AVATAR_MALE_TEACHER, status: "Inativo" },
        { id: 4, name: "Fernanda Lima", email: "fernanda.lima@escola.gov", role: "Secretaria", avatar: IMAGES.AVATAR_FEMALE_2, status: "Ativo" },
    ];

    return (
        <div className="p-4 lg:p-8 mx-auto max-w-7xl flex flex-col gap-6">
             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Usuários do Sistema</h2>
                    <p className="text-slate-500 dark:text-slate-400">Controle de acesso e permissões.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm transition-all">
                    <span className="material-symbols-outlined">add</span>
                    Novo Usuário
                </button>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Usuário</th>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">E-mail</th>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Perfil de Acesso</th>
                                <th className="px-6 py-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                                <th className="px-6 py-4 text-right font-semibold text-slate-700 dark:text-slate-300">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={user.avatar} alt={user.name} className="size-9 rounded-full object-cover border border-slate-200 dark:border-slate-600" />
                                            <span className="font-semibold text-slate-900 dark:text-white">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={`size-2 rounded-full ${user.status === 'Ativo' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                            <span className="text-slate-700 dark:text-slate-300">{user.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-1.5 text-slate-400 hover:text-primary transition-colors rounded hover:bg-slate-100 dark:hover:bg-slate-800" title="Editar">
                                                <span className="material-symbols-outlined text-[20px]">edit</span>
                                            </button>
                                            <button className="p-1.5 text-slate-400 hover:text-red-500 transition-colors rounded hover:bg-red-50 dark:hover:bg-red-900/20" title="Excluir">
                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal for Creating User */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl max-w-md w-full p-6 animate-scale-up">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Novo Usuário</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome Completo</label>
                                <input type="text" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">E-mail</label>
                                <input type="email" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Perfil de Acesso</label>
                                <select className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-2">
                                    <option>Selecione um perfil...</option>
                                    <option>Administrador Geral</option>
                                    <option>Gestor Escolar</option>
                                    <option>Secretaria</option>
                                    <option>Professor</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Senha Provisória</label>
                                <input type="password" className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                            </div>
                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors">Criar Usuário</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

// 8. Profiles Page
const Profiles = () => {
    const [profiles, setProfiles] = useState([
        { id: 1, title: "Administrador Geral", desc: "Acesso total a todos os módulos e configurações do sistema.", users: 3, icon: "admin_panel_settings" },
        { id: 2, title: "Gestor Escolar", desc: "Gerenciamento completo da unidade escolar, alunos e turmas.", users: 45, icon: "school" },
        { id: 3, title: "Secretaria", desc: "Acesso administrativo para matrículas, documentação e censo.", users: 128, icon: "support_agent" },
        { id: 4, title: "Professor", desc: "Lançamento de notas, frequências e conteúdos de aula.", users: 850, icon: "menu_book" },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProfile, setEditingProfile] = useState<any>(null);

    const handleEdit = (e: React.MouseEvent, profile: any) => {
        e.stopPropagation();
        setEditingProfile(profile);
        setIsModalOpen(true);
    };

    const handleDelete = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        if (confirm("Tem certeza que deseja excluir este perfil?")) {
            setProfiles(profiles.filter(p => p.id !== id));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock save
        if (!editingProfile) {
             const newProfile = { id: Date.now(), title: "Novo Perfil", desc: "Descrição do novo perfil", users: 0, icon: "verified_user" };
             setProfiles([...profiles, newProfile]);
        }
        setIsModalOpen(false);
        setEditingProfile(null);
    }

    return (
        <div className="p-4 lg:p-8 mx-auto max-w-7xl flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Perfis de Acesso</h2>
                    <p className="text-slate-500 dark:text-slate-400">Definição de papéis e responsabilidades no sistema.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm transition-all">
                    <span className="material-symbols-outlined">add_moderator</span>
                    Novo Perfil
                </button>
            </div>

            <div className="space-y-4">
                {profiles.map((profile) => (
                     <div key={profile.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary/50 transition-colors group">
                        <div className="size-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined">{profile.icon}</span>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{profile.title}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{profile.desc}</p>
                        </div>
                        <div className="flex items-center gap-4 justify-between sm:justify-end w-full sm:w-auto mt-2 sm:mt-0">
                             <div className="text-right hidden sm:block">
                                <span className="block text-lg font-bold text-slate-900 dark:text-white">{profile.users}</span>
                                <span className="text-xs text-slate-500">Usuários</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={(e) => handleEdit(e, profile)} className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined">edit</span>
                                </button>
                                <button onClick={(e) => handleDelete(e, profile.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                                    <span className="material-symbols-outlined">delete</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal for Create/Edit Profile */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl max-w-md w-full p-6 animate-scale-up">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{editingProfile ? 'Editar Perfil' : 'Novo Perfil'}</h3>
                            <button onClick={() => { setIsModalOpen(false); setEditingProfile(null); }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nome do Perfil</label>
                                <input type="text" defaultValue={editingProfile?.title} className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Descrição</label>
                                <textarea defaultValue={editingProfile?.desc} className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" rows={3}></textarea>
                            </div>
                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => { setIsModalOpen(false); setEditingProfile(null); }} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// 9. Module Config Page
const ModuleConfig = () => {
    const navigate = useNavigate();
    const [modules, setModules] = useState([
        { id: 1, title: "Dados Cadastrais da Escola", description: "Informações básicas, localização e contatos.", icon: "domain", color: "text-blue-600 dark:text-blue-400", bgColor: "bg-blue-50 dark:bg-blue-900/20", mandatory: true, status: "active" },
        { id: 2, title: "Infraestrutura Física", description: "Salas de aula, laboratórios e áreas comuns.", icon: "chair", color: "text-orange-600 dark:text-orange-400", bgColor: "bg-orange-50 dark:bg-orange-900/20", mandatory: false, status: "active" },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingModule, setEditingModule] = useState<any>(null);

    const handleEdit = (e: React.MouseEvent, module: any) => {
        e.stopPropagation(); // Prevent navigating
        setEditingModule(module);
        setIsModalOpen(true);
    };

    const handleDelete = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        if (confirm("Tem certeza que deseja excluir este módulo?")) {
            setModules(modules.filter(m => m.id !== id));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock save logic
        if (!editingModule) {
            const newModule = {
                id: Date.now(),
                title: "Novo Módulo",
                description: "Descrição do novo módulo.",
                icon: "folder",
                color: "text-purple-600",
                bgColor: "bg-purple-50",
                mandatory: false,
                status: "active"
            };
            setModules([...modules, newModule]);
        }
        setIsModalOpen(false);
        setEditingModule(null);
    };

    return (
        <div className="flex-1 flex justify-center py-8 px-4 sm:px-6">
            <div className="flex flex-col max-w-[960px] w-full gap-8">
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-2 max-w-2xl">
                        <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight">Configuração de Módulos</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-relaxed">Gerencie as etapas e formulários do processo de censo escolar.</p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm font-semibold shadow-sm transition-all whitespace-nowrap">
                        <span className="material-symbols-outlined">add_circle</span>
                        Novo Módulo
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1 rounded-xl p-5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A2633] shadow-sm">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-primary">view_module</span>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Módulos Ativos</p>
                        </div>
                        <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight">{modules.length}</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-xl p-5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A2633] shadow-sm">
                         <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-primary">quiz</span>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total de Perguntas</p>
                        </div>
                        <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight">45</p>
                    </div>
                    <div className="flex flex-col gap-1 rounded-xl p-5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A2633] shadow-sm">
                         <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-primary">schedule</span>
                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Tempo Estimado</p>
                        </div>
                        <p className="text-slate-900 dark:text-white text-3xl font-bold leading-tight">30 min</p>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                     {modules.map((module) => (
                        <div key={module.id} onClick={() => navigate(`/modules/${module.id}`)} className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1A2633] shadow-sm hover:border-primary/50 cursor-pointer transition-all">
                            <div className="text-slate-300 dark:text-slate-600"><span className="material-symbols-outlined">drag_indicator</span></div>
                            <div className={`shrink-0 flex items-center justify-center size-12 rounded-lg ${module.bgColor} ${module.color}`}>
                                <span className="material-symbols-outlined text-[24px]">{module.icon}</span>
                            </div>
                            <div className="flex flex-1 flex-col justify-center min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="text-slate-900 dark:text-white text-base font-bold truncate group-hover:text-primary transition-colors">{module.title}</p>
                                    {module.mandatory && (
                                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">Obrigatório</span>
                                    )}
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm truncate">{module.description}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={(e) => handleEdit(e, module)} className="p-2 text-slate-400 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors" title="Editar Informações">
                                    <span className="material-symbols-outlined">edit</span>
                                </button>
                                <button onClick={(e) => handleDelete(e, module.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Excluir Módulo">
                                    <span className="material-symbols-outlined">delete</span>
                                </button>
                                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
                            </div>
                        </div>
                     ))}
                </div>
            </div>

            {/* Modal for Create/Edit Module */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-xl max-w-md w-full p-6 animate-scale-up">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{editingModule ? 'Editar Módulo' : 'Novo Módulo'}</h3>
                            <button onClick={() => { setIsModalOpen(false); setEditingModule(null); }} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        <form onSubmit={handleSave} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Título do Módulo</label>
                                <input type="text" defaultValue={editingModule?.title} className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" placeholder="Ex: Infraestrutura" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Descrição</label>
                                <input type="text" defaultValue={editingModule?.description} className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-3 py-2" placeholder="Breve descrição do conteúdo" />
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="mandatory" defaultChecked={editingModule?.mandatory} className="rounded border-slate-300 text-primary focus:ring-primary" />
                                <label htmlFor="mandatory" className="text-sm text-slate-700 dark:text-slate-300">Este módulo é obrigatório</label>
                            </div>
                            <div className="pt-4 flex justify-end gap-2">
                                <button type="button" onClick={() => { setIsModalOpen(false); setEditingModule(null); }} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors">Cancelar</button>
                                <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

// 10. Module Builder (Questions) Page
const ModuleBuilder = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([
        { id: 1, type: "text", label: "Nome completo do responsável", required: true, options: [] as string[] },
        { id: 2, type: "select", label: "Tipo de vínculo", required: true, options: ["Pai", "Mãe", "Avô/Avó", "Outro"] },
    ]);

    const addQuestion = () => {
        const newQ = { id: Date.now(), type: "text", label: "Nova Pergunta", required: false, options: [] };
        setQuestions([...questions, newQ]);
    };

    const removeQuestion = (qId: number) => {
        setQuestions(questions.filter(q => q.id !== qId));
    };

    const updateQuestionType = (id: number, type: string) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, type, options: (type === 'select' || type === 'checkbox') && q.options.length === 0 ? ['Opção 1'] : q.options } : q));
    };

    const addOption = (qId: number) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, options: [...q.options, `Opção ${q.options.length + 1}`] } : q));
    };

    const updateOption = (qId: number, index: number, value: string) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[index] = value;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const removeOption = (qId: number, index: number) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                return { ...q, options: q.options.filter((_, i) => i !== index) };
            }
            return q;
        }));
    };

    return (
        <div className="flex-1 flex justify-center py-8 px-4 sm:px-6">
            <div className="flex flex-col max-w-[800px] w-full gap-6">
                <div className="flex items-center gap-4 mb-2">
                    <button onClick={() => navigate('/modules')} className="p-2 -ml-2 text-slate-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Construtor de Formulário</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Editando módulo ID: {id}</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm text-center border-dashed border-2">
                    <button onClick={addQuestion} className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-semibold transition-colors">
                        <span className="material-symbols-outlined">add_circle</span>
                        Adicionar Nova Pergunta
                    </button>
                </div>

                <div className="space-y-6">
                    {questions.map((q, index) => (
                        <div key={q.id} className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative group animate-fade-in-up transition-shadow hover:shadow-md">
                            <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2 z-10">
                                <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800" title="Duplicar">
                                    <span className="material-symbols-outlined text-[20px]">content_copy</span>
                                </button>
                                <button onClick={() => removeQuestion(q.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20" title="Excluir">
                                    <span className="material-symbols-outlined text-[20px]">delete</span>
                                </button>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-2 text-slate-400 font-mono text-sm select-none">{index + 1}.</div>
                                <div className="flex-1 space-y-4">
                                    {/* Question Title */}
                                    <input 
                                        type="text" 
                                        defaultValue={q.label} 
                                        className="w-full text-lg font-medium border-0 border-b border-transparent hover:border-slate-300 focus:border-primary focus:ring-0 bg-transparent text-slate-900 dark:text-white px-0 transition-colors placeholder-slate-400" 
                                        placeholder="Digite o título da pergunta..."
                                    />
                                    
                                    <div className="flex flex-wrap items-center gap-4">
                                        {/* Question Type Selector */}
                                        <div className="relative w-48">
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px] pointer-events-none">
                                                {q.type === 'text' ? 'short_text' : 
                                                 q.type === 'textarea' ? 'notes' : 
                                                 q.type === 'number' ? '123' : 
                                                 q.type === 'select' ? 'arrow_drop_down_circle' : 
                                                 q.type === 'checkbox' ? 'check_box' : 'calendar_today'}
                                            </span>
                                            <select 
                                                value={q.type}
                                                onChange={(e) => updateQuestionType(q.id, e.target.value)}
                                                className="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm h-10 pl-10 focus:ring-primary focus:border-primary"
                                            >
                                                <option value="text">Texto Curto</option>
                                                <option value="textarea">Texto Longo</option>
                                                <option value="number">Número</option>
                                                <option value="select">Seleção Única</option>
                                                <option value="checkbox">Múltipla Escolha</option>
                                                <option value="date">Data</option>
                                            </select>
                                        </div>
                                        
                                        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
                                        
                                        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer select-none">
                                            <input type="checkbox" defaultChecked={q.required} className="rounded border-slate-300 text-primary focus:ring-primary" />
                                            Obrigatória
                                        </label>
                                    </div>

                                    {/* Options Section for Select/Checkbox */}
                                    {(q.type === 'select' || q.type === 'checkbox') && (
                                        <div className="mt-4 pl-4 border-l-2 border-primary/20 bg-slate-50 dark:bg-slate-800/50 rounded-r-lg p-4">
                                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Opções de Resposta</p>
                                            <div className="space-y-2">
                                                {q.options.map((opt, optIndex) => (
                                                    <div key={optIndex} className="flex items-center gap-2 group/opt">
                                                        <span className="material-symbols-outlined text-slate-400 text-[18px]">
                                                            {q.type === 'select' ? 'radio_button_unchecked' : 'check_box_outline_blank'}
                                                        </span>
                                                        <input 
                                                            type="text" 
                                                            value={opt} 
                                                            onChange={(e) => updateOption(q.id, optIndex, e.target.value)}
                                                            className="flex-1 bg-transparent border-0 border-b border-transparent focus:border-primary focus:ring-0 text-sm text-slate-700 dark:text-slate-200 px-0 h-8 hover:border-slate-300 transition-colors placeholder-slate-400"
                                                        />
                                                        <button onClick={() => removeOption(q.id, optIndex)} className="opacity-0 group-hover/opt:opacity-100 text-slate-400 hover:text-red-500 p-1">
                                                            <span className="material-symbols-outlined text-[18px]">close</span>
                                                        </button>
                                                    </div>
                                                ))}
                                                <button onClick={() => addOption(q.id)} className="flex items-center gap-2 text-sm text-primary hover:text-primary-hover font-medium mt-2 pl-0.5">
                                                    <span className="material-symbols-outlined text-[18px]">add</span>
                                                    Adicionar opção
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {questions.length === 0 && (
                        <div className="text-center py-12 text-slate-400">
                            <span className="material-symbols-outlined text-4xl mb-2">post_add</span>
                            <p>Nenhuma pergunta adicionada ainda.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// 11. Import Data Section
const ImportData = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [importType, setImportType] = useState('schools');
    const [isImporting, setIsImporting] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleImport = () => {
        if (!file) return;
        setIsImporting(true);
        // Simulate import
        setTimeout(() => {
            alert(`Sucesso! Os dados de "${file.name}" foram importados para a categoria: ${importType}.`);
            setIsImporting(false);
            setFile(null);
        }, 2000);
    };

    return (
        <div className="p-4 lg:p-8 mx-auto max-w-4xl flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Importação de Dados</h2>
                <p className="text-slate-500 dark:text-slate-400">Envie arquivos CSV para atualizar a rede de ensino em massa.</p>
            </div>

            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm space-y-8">
                <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">1. Selecione a categoria dos dados</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { id: 'schools', label: 'Escolas', icon: 'domain' },
                            { id: 'professionals', label: 'Profissionais', icon: 'group' },
                            { id: 'students', label: 'Alunos', icon: 'school' },
                        ].map((type) => (
                            <button 
                                key={type.id}
                                onClick={() => setImportType(type.id)}
                                className={`flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all ${importType === type.id ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-slate-800 hover:border-slate-200'}`}
                            >
                                <span className={`material-symbols-outlined text-3xl ${importType === type.id ? 'text-primary' : 'text-slate-400'}`}>{type.icon}</span>
                                <span className={`text-sm font-bold ${importType === type.id ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>{type.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-4">2. Carregue seu arquivo CSV</label>
                    <div 
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center transition-all ${isDragging ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}
                    >
                        <input 
                            type="file" 
                            className="hidden" 
                            accept=".csv"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                        />
                        <div className="size-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors mb-4">
                            <span className="material-symbols-outlined text-3xl">{file ? 'description' : 'upload_file'}</span>
                        </div>
                        {file ? (
                            <div className="text-center animate-fade-in">
                                <p className="text-lg font-bold text-slate-900 dark:text-white mb-1">{file.name}</p>
                                <p className="text-sm text-slate-500">{(file.size / 1024).toFixed(2)} KB</p>
                                <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="mt-4 text-xs font-bold text-red-500 hover:underline">Remover arquivo</button>
                            </div>
                        ) : (
                            <div className="text-center">
                                <p className="text-lg font-bold text-slate-900 dark:text-white mb-1">Clique ou arraste o arquivo CSV aqui</p>
                                <p className="text-sm text-slate-500">Apenas arquivos .csv são permitidos</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 flex gap-4 items-start">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        <p className="font-bold mb-1">Dica de formatação:</p>
                        <p>Certifique-se de que a primeira linha do seu CSV contenha os cabeçalhos corretos. <button className="text-primary hover:underline font-bold">Baixar modelo CSV para {importType}</button></p>
                    </div>
                </div>

                <div className="pt-4 flex justify-center">
                    <button 
                        onClick={handleImport}
                        disabled={!file || isImporting}
                        className={`min-w-[200px] h-12 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${!file || isImporting ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-primary hover:bg-primary-hover text-white active:scale-95'}`}
                    >
                        {isImporting ? (
                            <>
                                <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                <span>Importando...</span>
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined">save_alt</span>
                                <span>Processar Importação</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

// 12. Main App Routing
const App = () => {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Login />} /> 
                <Route path="/recover" element={<Login />} />
                
                {/* Protected Routes */}
                <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
                <Route path="/censo" element={<Layout><CensoStep1 /></Layout>} />
                <Route path="/censo/step1" element={<Layout><CensoStep1 /></Layout>} />
                <Route path="/censo/step2" element={<Layout><CensoStep2 /></Layout>} />
                <Route path="/schools" element={<Layout><Schools /></Layout>} />
                <Route path="/professionals" element={<Layout><Professionals /></Layout>} />
                <Route path="/users" element={<Layout><Users /></Layout>} />
                <Route path="/modules" element={<Layout><ModuleConfig /></Layout>} />
                <Route path="/modules/:id" element={<Layout><ModuleBuilder /></Layout>} />
                <Route path="/profiles" element={<Layout><Profiles /></Layout>} />
                <Route path="/import" element={<Layout><ImportData /></Layout>} />
            </Routes>
        </HashRouter>
    );
};

export default App;