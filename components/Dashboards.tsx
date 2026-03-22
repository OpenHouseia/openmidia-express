
import React, { useState, useContext } from 'react';
import { AppContext } from '../AppContext';
import { getAiJsonResponse } from '../services/geminiService';
import { Type } from '@google/genai';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Card from './common/Card';
import Button from './common/Button';
import KpiCard from './common/KpiCard';
import { SparklesIcon } from './common/icons/Icons';

type DashboardType = 'lifecycle' | 'ranking' | 'product' | 'cost' | 'risk';

interface Kpi {
    title: string;
    value: string;
    trend: 'up' | 'down' | 'neutral';
    description: string;
}

interface ChartData {
    name: string;
    [key: string]: string | number;
}

interface DashboardData {
    title: string;
    kpis: Kpi[];
    mainChart: {
        title: string;
        type: 'bar' | 'line' | 'area';
        data: ChartData[];
        keys: string[];
    };
    aiInsight: string;
}

const dashboardOptions: { id: DashboardType; name: string, description: string }[] = [
    { id: 'lifecycle', name: 'Ciclo de Vida do Cliente', description: 'Analise a jornada do seu cliente, da aquisição à retenção.' },
    { id: 'ranking', name: 'Painel de Ranking', description: 'Simule sua posição no mercado e acompanhe métricas de crescimento.' },
    { id: 'product', name: 'Evolução do Produto', description: 'Monitore o engajamento com features e o progresso do roadmap.' },
    { id: 'cost', name: 'Eficiência de Custos', description: 'Acompanhe CAC, LTV, Burn Rate e outras métricas financeiras.' },
    { id: 'risk', name: 'Controle de Riscos', description: 'Identifique e visualize os principais riscos para sua operação.' },
];

const DUMMY_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        kpis: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    value: { type: Type.STRING },
                    trend: { type: Type.STRING, enum: ['up', 'down', 'neutral'] },
                    description: { type: Type.STRING }
                },
                required: ['title', 'value', 'trend', 'description']
            }
        },
        mainChart: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                type: { type: Type.STRING, enum: ['bar', 'line', 'area'] },
                data: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING }
                        },
                        additionalProperties: {
                           oneOf: [
                               { type: Type.STRING },
                               { type: Type.NUMBER }
                           ]
                        }
                    }
                },
                keys: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            },
            required: ['title', 'type', 'data', 'keys']
        },
        aiInsight: { type: Type.STRING }
    },
    required: ['title', 'kpis', 'mainChart', 'aiInsight']
};


const Dashboards: React.FC = () => {
    const { userSegment, activeProduct } = useContext(AppContext);
    const [selectedDashboard, setSelectedDashboard] = useState<DashboardType | null>(null);
    const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const generateDashboardData = async (type: DashboardType) => {
        if (!userSegment || !activeProduct) return;
        setIsLoading(true);
        setSelectedDashboard(type);
        setDashboardData(null);
        
        const selectedOption = dashboardOptions.find(d => d.id === type);
        const prompt = `
            Você é um especialista em Business Intelligence e Data Analytics para o mercado imobiliário brasileiro.
            O segmento de mercado é "Mercado Imobiliário".
            A empresa está trabalhando no produto/serviço "${activeProduct.name}", descrito como "${activeProduct.description}" para o público "${activeProduct.targetAudience}".
            
            Gere um JSON para um dashboard de "${selectedOption?.name}". O dashboard deve conter métricas, KPIs e dados de exemplo que sejam realistas e altamente relevantes para este produto e segmento específicos.
            A resposta DEVE ser um objeto JSON válido que corresponda ao esquema fornecido.
            O campo 'aiInsight' deve ser uma análise em 2 parágrafos sobre os dados gerados, fornecendo um conselho estratégico para o usuário com base no contexto do produto.
        `;
        
        const data = await getAiJsonResponse<DashboardData>(prompt, DUMMY_SCHEMA);
        setDashboardData(data);
        setIsLoading(false);
    };
    
    if (!activeProduct) {
      return (
          <div className="container mx-auto p-8 text-center">
              <h2 className="text-2xl font-bold text-white">Por favor, selecione um produto</h2>
              <p className="text-gray-400 mt-2">Vá para o Hub para selecionar ou criar um produto para gerar dashboards de análise.</p>
          </div>
      )
    }

    const renderChart = () => {
        if (!dashboardData) return null;
        const { type, data, keys } = dashboardData.mainChart;
        const colors = ["#00A9FF", "#FF3E9D", "#FFC700"];

        let chartContent;

        switch(type) {
            case 'bar':
                chartContent = <BarChart data={data}><CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} /><XAxis dataKey="name" stroke="#9ca3af" /><YAxis stroke="#9ca3af" /><Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} /><Legend /><Bar dataKey={keys[0]} fill={colors[0]} /><Bar dataKey={keys[1]} fill={colors[1]} /></BarChart>;
                break;
            case 'line':
                chartContent = <LineChart data={data}><CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} /><XAxis dataKey="name" stroke="#9ca3af" /><YAxis stroke="#9ca3af" /><Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} /><Legend /><Line type="monotone" dataKey={keys[0]} stroke={colors[0]} strokeWidth={2} /><Line type="monotone" dataKey={keys[1]} stroke={colors[1]} strokeWidth={2} /></LineChart>;
                break;
            case 'area':
                chartContent = <AreaChart data={data}><CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} /><XAxis dataKey="name" stroke="#9ca3af" /><YAxis stroke="#9ca3af" /><Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} /><Legend /><Area type="monotone" dataKey={keys[0]} stackId="1" stroke={colors[0]} fill={colors[0]} fillOpacity={0.3} /><Area type="monotone" dataKey={keys[1]} stackId="1" stroke={colors[1]} fill={colors[1]} fillOpacity={0.3} /></AreaChart>;
                break;
            default:
                return null;
        }
        
        return (
            <ResponsiveContainer width="100%" height={300}>
                {chartContent}
            </ResponsiveContainer>
        );
    }

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-96">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
                    <p className="mt-4 text-gray-300 text-lg">A OpenHouseMidIA está construindo seu dashboard para {activeProduct.name}...</p>
                    <p className="text-gray-500">Isso pode levar alguns segundos.</p>
                </div>
            );
        }

        if (dashboardData) {
            return (
                <div>
                     <h2 className="text-3xl font-bold text-white mb-6">{dashboardData.title}</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                         {dashboardData.kpis.map(kpi => <KpiCard key={kpi.title} {...kpi} />)}
                     </div>
                     <Card>
                         <h3 className="text-xl font-bold text-cyan-400 mb-4">{dashboardData.mainChart.title}</h3>
                         {renderChart()}
                     </Card>
                     <Card className="mt-8">
                         <h3 className="text-xl font-bold text-pink-400 mb-4">Análise da OpenHouseMidIA</h3>
                         <p className="text-gray-300 leading-relaxed">{dashboardData.aiInsight}</p>
                     </Card>
                </div>
            )
        }
        
        // Initial selection screen
        return (
             <Card className="text-center">
                <SparklesIcon className="h-12 w-12 text-cyan-300 mx-auto mb-4"/>
                <h2 className="text-3xl font-bold text-white mb-2">Dashboards de Inteligência</h2>
                <p className="text-lg text-gray-400 mb-8">Selecione um dashboard para que a IA gere uma análise completa para <span className="font-bold text-white">{activeProduct.name}</span>.</p>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                     {dashboardOptions.map(d => (
                         <Button variant="ghost" key={d.id} onClick={() => generateDashboardData(d.id)} className="h-full text-left flex-col items-start p-4">
                             <span className="font-bold text-white text-lg">{d.name}</span>
                             <span className="font-normal text-sm text-gray-400">{d.description}</span>
                         </Button>
                     ))}
                 </div>
             </Card>
        )
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between mb-8">
                <div className="flex-1">
                     <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">Centro de Análise</h1>
                     <p className="mt-2 text-base sm:text-lg text-gray-400">Métricas e KPIs para {activeProduct.name}.</p>
                </div>
                {dashboardData && (
                    <Button variant="secondary" onClick={() => { setDashboardData(null); setSelectedDashboard(null); }} className="mt-4 sm:mt-0">
                        Ver Outros Dashboards
                    </Button>
                )}
            </div>
            {renderContent()}
        </div>
    );
};

export default Dashboards;
