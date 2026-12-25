import type { ServiceDetail } from '../service-types';
import generativeAiDevelopment from './generative-ai-development';
import ragDevelopment from './rag-development';
import aiChatbotDevelopment from './ai-chatbot-development';
import whatsappChatbotDevelopment from './whatsapp-chatbot-development';
import aiIntegrationServices from './ai-integration-services';
import aiConsulting from './ai-consulting';
import mvpDevelopment from './mvp-development';
import saasDevelopment from './saas-development';
import healthcareSoftwareDevelopment from './healthcare-software-development';

/**
 * Focused landing services, one file per page. Each default-exports a
 * ServiceDetail and is rendered by /services/[slug] like the core services.
 */
export const EXTRA_SERVICES: ServiceDetail[] = [
    generativeAiDevelopment,
    ragDevelopment,
    aiChatbotDevelopment,
    whatsappChatbotDevelopment,
    aiIntegrationServices,
    aiConsulting,
    mvpDevelopment,
    saasDevelopment,
    healthcareSoftwareDevelopment,
];
