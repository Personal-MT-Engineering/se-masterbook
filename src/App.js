import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Problems from './pages/Problems';
import TechDetail from './pages/TechDetail';

// Lazy-loaded problem pages for code splitting
const InstagramSystemDesign = lazy(() => import('./pages/InstagramSystemDesign'));
const RecommendationSystem = lazy(() => import('./pages/RecommendationSystem'));
const MLInferencePlatform = lazy(() => import('./pages/MLInferencePlatform'));
const SearchRankingSystem = lazy(() => import('./pages/SearchRankingSystem'));
const ContentModerationSystem = lazy(() => import('./pages/ContentModerationSystem'));
const ConversationalAISystem = lazy(() => import('./pages/ConversationalAISystem'));
const RAGAtScale = lazy(() => import('./pages/RAGAtScale'));
const LargeScaleAIApp = lazy(() => import('./pages/LargeScaleAIApp'));

// AI System Design (#9-18)
const FraudDetectionSystem = lazy(() => import('./pages/FraudDetectionSystem'));
const AutonomousVehiclePerception = lazy(() => import('./pages/AutonomousVehiclePerception'));
const SpeechRecognitionSystem = lazy(() => import('./pages/SpeechRecognitionSystem'));
const TextToImageSystem = lazy(() => import('./pages/TextToImageSystem'));
const VideoUnderstandingPlatform = lazy(() => import('./pages/VideoUnderstandingPlatform'));
const RealTimeTranslation = lazy(() => import('./pages/RealTimeTranslation'));
const AICodeAssistant = lazy(() => import('./pages/AICodeAssistant'));
const KnowledgeGraphSystem = lazy(() => import('./pages/KnowledgeGraphSystem'));
const MultimodalAISystem = lazy(() => import('./pages/MultimodalAISystem'));
const AIAgentOrchestration = lazy(() => import('./pages/AIAgentOrchestration'));

// DevOps (#19-28)
const CICDPipeline = lazy(() => import('./pages/CICDPipeline'));
const ContainerOrchestration = lazy(() => import('./pages/ContainerOrchestration'));
const MonitoringAlertingSystem = lazy(() => import('./pages/MonitoringAlertingSystem'));
const LogAggregationSystem = lazy(() => import('./pages/LogAggregationSystem'));
const InfrastructureAsCode = lazy(() => import('./pages/InfrastructureAsCode'));
const ServiceMesh = lazy(() => import('./pages/ServiceMesh'));
const DeploymentStrategies = lazy(() => import('./pages/DeploymentStrategies'));
const SecretsManagement = lazy(() => import('./pages/SecretsManagement'));
const DistributedTracing = lazy(() => import('./pages/DistributedTracing'));
const GitOpsPlatform = lazy(() => import('./pages/GitOpsPlatform'));

// Database Design (#29-38)
const DistributedSQLDatabase = lazy(() => import('./pages/DistributedSQLDatabase'));
const TimeSeriesDatabase = lazy(() => import('./pages/TimeSeriesDatabase'));
const GraphDatabase = lazy(() => import('./pages/GraphDatabase'));
const DocumentStore = lazy(() => import('./pages/DocumentStore'));
const KeyValueStore = lazy(() => import('./pages/KeyValueStore'));
const DataWarehouse = lazy(() => import('./pages/DataWarehouse'));
const ChangeDataCapture = lazy(() => import('./pages/ChangeDataCapture'));
const DatabaseReplication = lazy(() => import('./pages/DatabaseReplication'));
const QueryOptimizer = lazy(() => import('./pages/QueryOptimizer'));
const SearchEngine = lazy(() => import('./pages/SearchEngine'));

// Software Engineering (#39-48)
const RateLimiter = lazy(() => import('./pages/RateLimiter'));
const URLShortener = lazy(() => import('./pages/URLShortener'));
const DistributedTaskQueue = lazy(() => import('./pages/DistributedTaskQueue'));
const WebCrawler = lazy(() => import('./pages/WebCrawler'));
const NotificationSystem = lazy(() => import('./pages/NotificationSystem'));
const ChatApplication = lazy(() => import('./pages/ChatApplication'));
const PaymentSystem = lazy(() => import('./pages/PaymentSystem'));
const AuthSystem = lazy(() => import('./pages/AuthSystem'));
const FileStorageSystem = lazy(() => import('./pages/FileStorageSystem'));
const CollaborativeEditor = lazy(() => import('./pages/CollaborativeEditor'));

// Mixed System Design (#49-58)
const RideSharingSystem = lazy(() => import('./pages/RideSharingSystem'));
const VideoStreamingPlatform = lazy(() => import('./pages/VideoStreamingPlatform'));
const SocialMediaFeed = lazy(() => import('./pages/SocialMediaFeed'));
const TicketBookingSystem = lazy(() => import('./pages/TicketBookingSystem'));
const EcommercePlatform = lazy(() => import('./pages/EcommercePlatform'));
const FoodDeliverySystem = lazy(() => import('./pages/FoodDeliverySystem'));
const MapsNavigation = lazy(() => import('./pages/MapsNavigation'));
const GamingLeaderboard = lazy(() => import('./pages/GamingLeaderboard'));
const IoTHealthMonitoring = lazy(() => import('./pages/IoTHealthMonitoring'));
const AdServingSystem = lazy(() => import('./pages/AdServingSystem'));

// AI Architecture (#59-88)
const ModelTrainingPipeline = lazy(() => import('./pages/ModelTrainingPipeline'));
const DataLabelingPlatform = lazy(() => import('./pages/DataLabelingPlatform'));
const AIModelMarketplace = lazy(() => import('./pages/AIModelMarketplace'));
const FederatedLearning = lazy(() => import('./pages/FederatedLearning'));
const MLFeaturePlatform = lazy(() => import('./pages/MLFeaturePlatform'));
const AnomalyDetection = lazy(() => import('./pages/AnomalyDetection'));
const NLPDocumentPipeline = lazy(() => import('./pages/NLPDocumentPipeline'));
const ComputerVisionPipeline = lazy(() => import('./pages/ComputerVisionPipeline'));
const ReinforcementLearningPlatform = lazy(() => import('./pages/ReinforcementLearningPlatform'));
const AISafetyAlignment = lazy(() => import('./pages/AISafetyAlignment'));
const MultiTenantMLPlatform = lazy(() => import('./pages/MultiTenantMLPlatform'));
const ModelCompression = lazy(() => import('./pages/ModelCompression'));
const PromptEngineeringPlatform = lazy(() => import('./pages/PromptEngineeringPlatform'));
const PersonalizationEngine = lazy(() => import('./pages/PersonalizationEngine'));
const SyntheticDataGeneration = lazy(() => import('./pages/SyntheticDataGeneration'));
const AIEvaluationBenchmarking = lazy(() => import('./pages/AIEvaluationBenchmarking'));
const VectorSearchInfrastructure = lazy(() => import('./pages/VectorSearchInfrastructure'));
const LLMFineTuningPlatform = lazy(() => import('./pages/LLMFineTuningPlatform'));
const AIWorkflowOrchestrator = lazy(() => import('./pages/AIWorkflowOrchestrator'));
const RealTimeEmbeddingService = lazy(() => import('./pages/RealTimeEmbeddingService'));
const MultiAgentSystem = lazy(() => import('./pages/MultiAgentSystem'));
const AIObservabilityPlatform = lazy(() => import('./pages/AIObservabilityPlatform'));
const ResponsibleAIGovernance = lazy(() => import('./pages/ResponsibleAIGovernance'));
const AIDataPipeline = lazy(() => import('./pages/AIDataPipeline'));
const ContinuousLearningPlatform = lazy(() => import('./pages/ContinuousLearningPlatform'));
const MultimodalRetrieval = lazy(() => import('./pages/MultimodalRetrieval'));
const EdgeAIInference = lazy(() => import('./pages/EdgeAIInference'));
const AIGatewayRouter = lazy(() => import('./pages/AIGatewayRouter'));
const DistributedTrainingInfra = lazy(() => import('./pages/DistributedTrainingInfra'));
const LLMCachingOptimization = lazy(() => import('./pages/LLMCachingOptimization'));
const CloudMigrationStrategy = lazy(() => import('./pages/CloudMigrationStrategy'));

// Cloud & Fundamentals (#90-94)
const AWSCloudComponents = lazy(() => import('./pages/AWSCloudComponents'));
const AzureCloudComponents = lazy(() => import('./pages/AzureCloudComponents'));
const GoogleCloudComponents = lazy(() => import('./pages/GoogleCloudComponents'));
const OracleCloudComponents = lazy(() => import('./pages/OracleCloudComponents'));
const SystemDesignApproach = lazy(() => import('./pages/SystemDesignApproach'));

// AI Productivity Tools (#95+)
const ClaudeCodeEnterprise = lazy(() => import('./pages/ClaudeCodeEnterprise'));
const AIToolsOrchestration = lazy(() => import('./pages/AIToolsOrchestration'));
const KimiK2Enterprise = lazy(() => import('./pages/KimiK2Enterprise'));
const GLM4Enterprise = lazy(() => import('./pages/GLM4Enterprise'));

// Interview Prep (#99-108)
const AIMLInterviewPrep = lazy(() => import('./pages/AIMLInterviewPrep'));
const SystemDesignFundamentals = lazy(() => import('./pages/SystemDesignFundamentals'));
const DevOpsFundamentals = lazy(() => import('./pages/DevOpsFundamentals'));
const InfrastructureFundamentals = lazy(() => import('./pages/InfrastructureFundamentals'));
const CloudFundamentals = lazy(() => import('./pages/CloudFundamentals'));
const OSFundamentals = lazy(() => import('./pages/OSFundamentals'));
const DatabaseFundamentals = lazy(() => import('./pages/DatabaseFundamentals'));
const NetworkingFundamentals = lazy(() => import('./pages/NetworkingFundamentals'));
const SecurityFundamentals = lazy(() => import('./pages/SecurityFundamentals'));
const DSAFundamentals = lazy(() => import('./pages/DSAFundamentals'));

function Loading() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        <div style={{ fontSize: '1.5rem', marginBottom: 8 }}>Loading...</div>
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problems/instagram-system-design" element={<InstagramSystemDesign />} />
          <Route path="/problems/recommendation-system" element={<RecommendationSystem />} />
          <Route path="/problems/ml-inference-platform" element={<MLInferencePlatform />} />
          <Route path="/problems/search-ranking-system" element={<SearchRankingSystem />} />
          <Route path="/problems/content-moderation-system" element={<ContentModerationSystem />} />
          <Route path="/problems/conversational-ai-system" element={<ConversationalAISystem />} />
          <Route path="/problems/rag-at-scale" element={<RAGAtScale />} />
          <Route path="/problems/large-scale-ai-app" element={<LargeScaleAIApp />} />

          {/* AI System Design (#9-18) */}
          <Route path="/problems/fraud-detection-system" element={<FraudDetectionSystem />} />
          <Route path="/problems/autonomous-vehicle-perception" element={<AutonomousVehiclePerception />} />
          <Route path="/problems/speech-recognition-system" element={<SpeechRecognitionSystem />} />
          <Route path="/problems/text-to-image-system" element={<TextToImageSystem />} />
          <Route path="/problems/video-understanding-platform" element={<VideoUnderstandingPlatform />} />
          <Route path="/problems/real-time-translation" element={<RealTimeTranslation />} />
          <Route path="/problems/ai-code-assistant" element={<AICodeAssistant />} />
          <Route path="/problems/knowledge-graph-system" element={<KnowledgeGraphSystem />} />
          <Route path="/problems/multimodal-ai-system" element={<MultimodalAISystem />} />
          <Route path="/problems/ai-agent-orchestration" element={<AIAgentOrchestration />} />

          {/* DevOps (#19-28) */}
          <Route path="/problems/ci-cd-pipeline" element={<CICDPipeline />} />
          <Route path="/problems/container-orchestration" element={<ContainerOrchestration />} />
          <Route path="/problems/monitoring-alerting-system" element={<MonitoringAlertingSystem />} />
          <Route path="/problems/log-aggregation-system" element={<LogAggregationSystem />} />
          <Route path="/problems/infrastructure-as-code" element={<InfrastructureAsCode />} />
          <Route path="/problems/service-mesh" element={<ServiceMesh />} />
          <Route path="/problems/deployment-strategies" element={<DeploymentStrategies />} />
          <Route path="/problems/secrets-management" element={<SecretsManagement />} />
          <Route path="/problems/distributed-tracing" element={<DistributedTracing />} />
          <Route path="/problems/gitops-platform" element={<GitOpsPlatform />} />

          {/* Database Design (#29-38) */}
          <Route path="/problems/distributed-sql-database" element={<DistributedSQLDatabase />} />
          <Route path="/problems/time-series-database" element={<TimeSeriesDatabase />} />
          <Route path="/problems/graph-database" element={<GraphDatabase />} />
          <Route path="/problems/document-store" element={<DocumentStore />} />
          <Route path="/problems/key-value-store" element={<KeyValueStore />} />
          <Route path="/problems/data-warehouse" element={<DataWarehouse />} />
          <Route path="/problems/change-data-capture" element={<ChangeDataCapture />} />
          <Route path="/problems/database-replication" element={<DatabaseReplication />} />
          <Route path="/problems/query-optimizer" element={<QueryOptimizer />} />
          <Route path="/problems/search-engine" element={<SearchEngine />} />

          {/* Software Engineering (#39-48) */}
          <Route path="/problems/rate-limiter" element={<RateLimiter />} />
          <Route path="/problems/url-shortener" element={<URLShortener />} />
          <Route path="/problems/distributed-task-queue" element={<DistributedTaskQueue />} />
          <Route path="/problems/web-crawler" element={<WebCrawler />} />
          <Route path="/problems/notification-system" element={<NotificationSystem />} />
          <Route path="/problems/chat-application" element={<ChatApplication />} />
          <Route path="/problems/payment-system" element={<PaymentSystem />} />
          <Route path="/problems/auth-system" element={<AuthSystem />} />
          <Route path="/problems/file-storage-system" element={<FileStorageSystem />} />
          <Route path="/problems/collaborative-editor" element={<CollaborativeEditor />} />

          {/* Mixed System Design (#49-58) */}
          <Route path="/problems/ride-sharing-system" element={<RideSharingSystem />} />
          <Route path="/problems/video-streaming-platform" element={<VideoStreamingPlatform />} />
          <Route path="/problems/social-media-feed" element={<SocialMediaFeed />} />
          <Route path="/problems/ticket-booking-system" element={<TicketBookingSystem />} />
          <Route path="/problems/ecommerce-platform" element={<EcommercePlatform />} />
          <Route path="/problems/food-delivery-system" element={<FoodDeliverySystem />} />
          <Route path="/problems/maps-navigation" element={<MapsNavigation />} />
          <Route path="/problems/gaming-leaderboard" element={<GamingLeaderboard />} />
          <Route path="/problems/iot-health-monitoring" element={<IoTHealthMonitoring />} />
          <Route path="/problems/ad-serving-system" element={<AdServingSystem />} />

          {/* AI Architecture (#59-88) */}
          <Route path="/problems/model-training-pipeline" element={<ModelTrainingPipeline />} />
          <Route path="/problems/data-labeling-platform" element={<DataLabelingPlatform />} />
          <Route path="/problems/ai-model-marketplace" element={<AIModelMarketplace />} />
          <Route path="/problems/federated-learning" element={<FederatedLearning />} />
          <Route path="/problems/ml-feature-platform" element={<MLFeaturePlatform />} />
          <Route path="/problems/anomaly-detection" element={<AnomalyDetection />} />
          <Route path="/problems/nlp-document-pipeline" element={<NLPDocumentPipeline />} />
          <Route path="/problems/computer-vision-pipeline" element={<ComputerVisionPipeline />} />
          <Route path="/problems/reinforcement-learning-platform" element={<ReinforcementLearningPlatform />} />
          <Route path="/problems/ai-safety-alignment" element={<AISafetyAlignment />} />
          <Route path="/problems/multi-tenant-ml-platform" element={<MultiTenantMLPlatform />} />
          <Route path="/problems/model-compression" element={<ModelCompression />} />
          <Route path="/problems/prompt-engineering-platform" element={<PromptEngineeringPlatform />} />
          <Route path="/problems/personalization-engine" element={<PersonalizationEngine />} />
          <Route path="/problems/synthetic-data-generation" element={<SyntheticDataGeneration />} />
          <Route path="/problems/ai-evaluation-benchmarking" element={<AIEvaluationBenchmarking />} />
          <Route path="/problems/vector-search-infrastructure" element={<VectorSearchInfrastructure />} />
          <Route path="/problems/llm-fine-tuning-platform" element={<LLMFineTuningPlatform />} />
          <Route path="/problems/ai-workflow-orchestrator" element={<AIWorkflowOrchestrator />} />
          <Route path="/problems/real-time-embedding-service" element={<RealTimeEmbeddingService />} />
          <Route path="/problems/multi-agent-system" element={<MultiAgentSystem />} />
          <Route path="/problems/ai-observability-platform" element={<AIObservabilityPlatform />} />
          <Route path="/problems/responsible-ai-governance" element={<ResponsibleAIGovernance />} />
          <Route path="/problems/ai-data-pipeline" element={<AIDataPipeline />} />
          <Route path="/problems/continuous-learning-platform" element={<ContinuousLearningPlatform />} />
          <Route path="/problems/multimodal-retrieval" element={<MultimodalRetrieval />} />
          <Route path="/problems/edge-ai-inference" element={<EdgeAIInference />} />
          <Route path="/problems/ai-gateway-router" element={<AIGatewayRouter />} />
          <Route path="/problems/distributed-training-infra" element={<DistributedTrainingInfra />} />
          <Route path="/problems/llm-caching-optimization" element={<LLMCachingOptimization />} />
          <Route path="/problems/cloud-migration-strategy" element={<CloudMigrationStrategy />} />

          {/* Cloud & Fundamentals (#90-94) */}
          <Route path="/problems/aws-cloud-components" element={<AWSCloudComponents />} />
          <Route path="/problems/azure-cloud-components" element={<AzureCloudComponents />} />
          <Route path="/problems/google-cloud-components" element={<GoogleCloudComponents />} />
          <Route path="/problems/oracle-cloud-components" element={<OracleCloudComponents />} />
          <Route path="/problems/system-design-approach" element={<SystemDesignApproach />} />

          {/* AI Productivity Tools (#95+) */}
          <Route path="/problems/claude-code-enterprise" element={<ClaudeCodeEnterprise />} />
          <Route path="/problems/ai-tools-orchestration" element={<AIToolsOrchestration />} />
          <Route path="/problems/kimi-k2-enterprise" element={<KimiK2Enterprise />} />
          <Route path="/problems/glm4-enterprise" element={<GLM4Enterprise />} />

          {/* Interview Prep (#99-108) */}
          <Route path="/problems/ai-ml-interview-prep" element={<AIMLInterviewPrep />} />
          <Route path="/problems/system-design-fundamentals" element={<SystemDesignFundamentals />} />
          <Route path="/problems/devops-fundamentals" element={<DevOpsFundamentals />} />
          <Route path="/problems/infrastructure-fundamentals" element={<InfrastructureFundamentals />} />
          <Route path="/problems/cloud-fundamentals" element={<CloudFundamentals />} />
          <Route path="/problems/os-fundamentals" element={<OSFundamentals />} />
          <Route path="/problems/database-fundamentals" element={<DatabaseFundamentals />} />
          <Route path="/problems/networking-fundamentals" element={<NetworkingFundamentals />} />
          <Route path="/problems/security-fundamentals" element={<SecurityFundamentals />} />
          <Route path="/problems/dsa-fundamentals" element={<DSAFundamentals />} />

          <Route path="/tech/:techId" element={<TechDetail />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
