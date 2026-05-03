"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  AlertTriangle,
  Database,
  Cpu,
  BarChart3,
  Shield,
  Rocket,
  Code,
  FileText,
  Layers,
  CheckCircle2,
  XCircle,
} from "lucide-react"

export default function FakeNewsDetectorGuide() {
  const [activeSection, setActiveSection] = useState("overview")

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Shield className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight">Fake News Detection System</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            A complete, production-ready guide for building AI-powered misinformation detection
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge variant="secondary">NLP</Badge>
            <Badge variant="secondary">Machine Learning</Badge>
            <Badge variant="secondary">BERT</Badge>
            <Badge variant="secondary">Python</Badge>
            <Badge variant="secondary">Production-Ready</Badge>
          </div>
        </div>

        <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
          <TabsList className="mb-6 grid w-full grid-cols-4 lg:grid-cols-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
            <TabsTrigger value="models">Models</TabsTrigger>
            <TabsTrigger value="evaluation">Evaluation</TabsTrigger>
            <TabsTrigger value="bias">Bias</TabsTrigger>
            <TabsTrigger value="deployment">Deploy</TabsTrigger>
            <TabsTrigger value="examples">Examples</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>

          {/* Overview Section */}
          <TabsContent value="overview">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    Problem Definition
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">What is Fake News?</h4>
                    <p className="text-sm text-muted-foreground">
                      Deliberately fabricated information presented as legitimate news to deceive readers.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Categories:</h4>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-red-500" />
                        <span><strong>Fabricated:</strong> Completely false content</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-orange-500" />
                        <span><strong>Manipulated:</strong> Distorted facts/context</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-yellow-500" />
                        <span><strong>Misleading:</strong> Clickbait, sensationalism</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                        <span><strong>Satire:</strong> Intentional parody (edge case)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-purple-500" />
                        <span><strong>Propaganda:</strong> Biased political content</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-500" />
                    Recommended Datasets
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <strong>LIAR Dataset</strong>
                      <p className="text-muted-foreground">12.8K labeled statements from PolitiFact (6-class)</p>
                    </li>
                    <li>
                      <strong>FakeNewsNet</strong>
                      <p className="text-muted-foreground">News content + social context from PolitiFact & GossipCop</p>
                    </li>
                    <li>
                      <strong>ISOT Fake News Dataset</strong>
                      <p className="text-muted-foreground">44K articles (21K real, 23K fake)</p>
                    </li>
                    <li>
                      <strong>COVID-19 Fake News Dataset</strong>
                      <p className="text-muted-foreground">Domain-specific pandemic misinformation</p>
                    </li>
                    <li>
                      <strong>FEVER</strong>
                      <p className="text-muted-foreground">185K claims for fact verification against Wikipedia</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-green-500" />
                    Technology Stack
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <h4 className="mb-2 font-semibold">Core Libraries</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Python 3.9+</li>
                        <li>• PyTorch / TensorFlow</li>
                        <li>• Hugging Face Transformers</li>
                        <li>• scikit-learn</li>
                        <li>• spaCy / NLTK</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Data Processing</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Pandas / NumPy</li>
                        <li>• BeautifulSoup / Scrapy</li>
                        <li>• NLTK / TextBlob</li>
                        <li>• Regex patterns</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Deployment</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• FastAPI / Flask</li>
                        <li>• Docker / Kubernetes</li>
                        <li>• Redis (caching)</li>
                        <li>• PostgreSQL</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Pipeline Section */}
          <TabsContent value="pipeline">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>End-to-End ML Pipeline</CardTitle>
                  <CardDescription>Complete workflow from raw data to predictions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[
                      {
                        step: 1,
                        title: "Data Collection",
                        items: [
                          "Scrape news sources (APIs/web)",
                          "Load benchmark datasets",
                          "Collect social media posts",
                          "Aggregate fact-check databases",
                        ],
                      },
                      {
                        step: 2,
                        title: "Preprocessing",
                        items: [
                          "Text normalization (lowercase, unicode)",
                          "Remove HTML/special characters",
                          "Tokenization",
                          "Stopword removal (optional)",
                          "Lemmatization/stemming",
                        ],
                      },
                      {
                        step: 3,
                        title: "Feature Engineering",
                        items: [
                          "TF-IDF vectors",
                          "Word embeddings (Word2Vec, GloVe)",
                          "Contextual embeddings (BERT)",
                          "Linguistic features (POS, entities)",
                          "Sentiment scores",
                        ],
                      },
                      {
                        step: 4,
                        title: "Model Training",
                        items: [
                          "Train/validation/test split",
                          "Hyperparameter tuning",
                          "Cross-validation",
                          "Handle class imbalance",
                          "Model checkpointing",
                        ],
                      },
                      {
                        step: 5,
                        title: "Evaluation",
                        items: [
                          "Accuracy, Precision, Recall, F1",
                          "Confusion matrix analysis",
                          "ROC-AUC curves",
                          "Error analysis",
                          "Cross-domain testing",
                        ],
                      },
                      {
                        step: 6,
                        title: "Deployment",
                        items: [
                          "Model serialization (ONNX)",
                          "REST API development",
                          "Load balancing",
                          "Monitoring & logging",
                          "A/B testing",
                        ],
                      },
                    ].map((phase) => (
                      <Card key={phase.step} className="border-2">
                        <CardHeader className="pb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="h-6 w-6 rounded-full p-0 text-center">
                              {phase.step}
                            </Badge>
                            <CardTitle className="text-base">{phase.title}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {phase.items.map((item, i) => (
                              <li key={i}>• {item}</li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Models Section */}
          <TabsContent value="models">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-purple-500" />
                    Modeling Approaches
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Rule-Based */}
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 flex items-center gap-2 font-semibold">
                      <Badge>Level 1</Badge> Rule-Based Systems
                    </h3>
                    <p className="mb-3 text-sm text-muted-foreground">
                      Fast, interpretable baseline using heuristics and patterns.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium">Techniques:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>• Keyword blacklists (clickbait phrases)</li>
                          <li>• Source credibility scoring</li>
                          <li>• URL pattern matching</li>
                          <li>• Sentiment extremity detection</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Pros/Cons:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>✅ Explainable decisions</li>
                          <li>✅ No training required</li>
                          <li>❌ Poor generalization</li>
                          <li>❌ High maintenance</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Classical ML */}
                  <div className="rounded-lg border p-4">
                    <h3 className="mb-2 flex items-center gap-2 font-semibold">
                      <Badge variant="secondary">Level 2</Badge> Classical Machine Learning
                    </h3>
                    <p className="mb-3 text-sm text-muted-foreground">
                      Traditional ML with engineered features. Good balance of performance and speed.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium">Algorithms:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>• Logistic Regression (baseline)</li>
                          <li>• Naive Bayes (text classification)</li>
                          <li>• SVM with RBF kernel</li>
                          <li>• Random Forest / XGBoost</li>
                          <li>• Ensemble voting classifiers</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Features:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>• TF-IDF (unigrams + bigrams)</li>
                          <li>• Part-of-speech distributions</li>
                          <li>• Named entity counts</li>
                          <li>• Readability scores</li>
                          <li>• Sentiment polarity</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Deep Learning */}
                  <div className="rounded-lg border border-primary/50 bg-primary/5 p-4">
                    <h3 className="mb-2 flex items-center gap-2 font-semibold">
                      <Badge variant="default">Level 3</Badge> Deep Learning (Recommended)
                    </h3>
                    <p className="mb-3 text-sm text-muted-foreground">
                      State-of-the-art performance using transformer architectures.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-sm font-medium">Models:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>• <strong>BERT</strong> (bert-base-uncased)</li>
                          <li>• <strong>RoBERTa</strong> (roberta-base)</li>
                          <li>• <strong>DistilBERT</strong> (faster inference)</li>
                          <li>• <strong>LSTM/BiLSTM</strong> with attention</li>
                          <li>• <strong>CNN-Text</strong> for fast classification</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Best Practices:</h4>
                        <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                          <li>• Fine-tune on domain data</li>
                          <li>• Use learning rate warmup</li>
                          <li>• Apply dropout (0.1-0.3)</li>
                          <li>• Gradient clipping (max_norm=1.0)</li>
                          <li>• Mixed precision training</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Evaluation Section */}
          <TabsContent value="evaluation">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-green-500" />
                    Evaluation Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="rounded border p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Accuracy</h4>
                        <Badge variant="outline">Overall</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Percentage of correct predictions. Misleading with imbalanced data.
                      </p>
                      <code className="mt-2 block text-xs">(TP + TN) / (TP + TN + FP + FN)</code>
                    </div>

                    <div className="rounded border p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Precision</h4>
                        <Badge variant="outline">Critical</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Of predicted fakes, how many are actually fake? Reduces false accusations.
                      </p>
                      <code className="mt-2 block text-xs">TP / (TP + FP)</code>
                    </div>

                    <div className="rounded border p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">Recall</h4>
                        <Badge variant="outline">Critical</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Of actual fakes, how many did we catch? Reduces missed misinformation.
                      </p>
                      <code className="mt-2 block text-xs">TP / (TP + FN)</code>
                    </div>

                    <div className="rounded border border-primary p-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">F1 Score</h4>
                        <Badge>Primary</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Harmonic mean of precision and recall. Best single metric for this task.
                      </p>
                      <code className="mt-2 block text-xs">2 × (Precision × Recall) / (Precision + Recall)</code>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Target Benchmarks</CardTitle>
                  <CardDescription>Expected performance on standard datasets</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>ISOT Dataset (Binary)</span>
                        <span className="font-medium">95-99%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 w-[97%] rounded-full bg-green-500" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>FakeNewsNet (Binary)</span>
                        <span className="font-medium">85-92%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 w-[88%] rounded-full bg-green-500" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>LIAR (6-class)</span>
                        <span className="font-medium">65-75%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 w-[70%] rounded-full bg-yellow-500" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>Cross-Domain Transfer</span>
                        <span className="font-medium">60-75%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-2 w-[67%] rounded-full bg-orange-500" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded bg-muted p-3">
                    <h4 className="text-sm font-semibold">Key Insight</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      High accuracy on single datasets often doesn&apos;t transfer. Always evaluate on
                      held-out domains and time periods.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bias Section */}
          <TabsContent value="bias">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-amber-500" />
                  Reducing Bias & Improving Reliability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Data-Level Strategies</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Diverse Sources:</strong> Include news from multiple political viewpoints, regions, and time periods</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Class Balancing:</strong> Use SMOTE, class weights, or undersampling to handle imbalanced labels</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Temporal Splits:</strong> Train on older data, test on newer to simulate real deployment</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Augmentation:</strong> Back-translation, paraphrasing to increase diversity</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">Model-Level Strategies</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Adversarial Training:</strong> Add domain-adversarial layers to learn source-invariant features</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Ensemble Methods:</strong> Combine models trained on different data subsets</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Calibration:</strong> Use temperature scaling for reliable confidence scores</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        <span><strong>Explainability:</strong> LIME/SHAP analysis to detect spurious correlations</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4 md:col-span-2">
                    <h3 className="font-semibold">Common Pitfalls to Avoid</h3>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="rounded border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950">
                        <h4 className="text-sm font-medium text-red-700 dark:text-red-400">Source Leakage</h4>
                        <p className="mt-1 text-xs text-red-600 dark:text-red-500">
                          Model learns &quot;CNN = real&quot; instead of content patterns. Mask source names during training.
                        </p>
                      </div>
                      <div className="rounded border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950">
                        <h4 className="text-sm font-medium text-red-700 dark:text-red-400">Topic Bias</h4>
                        <p className="mt-1 text-xs text-red-600 dark:text-red-500">
                          If fake news is mostly political, model may flag all political content. Diversify topics.
                        </p>
                      </div>
                      <div className="rounded border border-red-200 bg-red-50 p-3 dark:border-red-900 dark:bg-red-950">
                        <h4 className="text-sm font-medium text-red-700 dark:text-red-400">Style Overfitting</h4>
                        <p className="mt-1 text-xs text-red-600 dark:text-red-500">
                          Learning writing style rather than factual accuracy. Use fact-verification signals when possible.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deployment Section */}
          <TabsContent value="deployment">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Rocket className="h-5 w-5 text-blue-500" />
                    Production Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div className="rounded border p-3">
                      <h4 className="font-medium">API Layer</h4>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>• FastAPI with async endpoints</li>
                        <li>• Rate limiting (100 req/min per user)</li>
                        <li>• JWT authentication</li>
                        <li>• Request validation with Pydantic</li>
                      </ul>
                    </div>
                    <div className="rounded border p-3">
                      <h4 className="font-medium">Model Serving</h4>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>• TorchServe or Triton Inference Server</li>
                        <li>• ONNX optimization for faster inference</li>
                        <li>• Model versioning with MLflow</li>
                        <li>• GPU instances for throughput</li>
                      </ul>
                    </div>
                    <div className="rounded border p-3">
                      <h4 className="font-medium">Infrastructure</h4>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>• Kubernetes for orchestration</li>
                        <li>• Redis for caching predictions</li>
                        <li>• PostgreSQL for audit logs</li>
                        <li>• Prometheus + Grafana monitoring</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between rounded border p-3">
                      <div>
                        <h4 className="font-medium">Latency (p99)</h4>
                        <p className="text-sm text-muted-foreground">Single article inference</p>
                      </div>
                      <Badge variant="outline" className="text-lg">{"<"} 200ms</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded border p-3">
                      <div>
                        <h4 className="font-medium">Throughput</h4>
                        <p className="text-sm text-muted-foreground">Per GPU instance</p>
                      </div>
                      <Badge variant="outline" className="text-lg">500+ req/s</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded border p-3">
                      <div>
                        <h4 className="font-medium">Availability</h4>
                        <p className="text-sm text-muted-foreground">Monthly uptime target</p>
                      </div>
                      <Badge variant="outline" className="text-lg">99.9%</Badge>
                    </div>
                    <div className="flex items-center justify-between rounded border p-3">
                      <div>
                        <h4 className="font-medium">Model Size</h4>
                        <p className="text-sm text-muted-foreground">Quantized DistilBERT</p>
                      </div>
                      <Badge variant="outline" className="text-lg">~250MB</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Integration Options</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded border p-4">
                      <h4 className="mb-2 font-medium">REST API</h4>
                      <p className="mb-3 text-sm text-muted-foreground">
                        Standard HTTP endpoints for server-side integration
                      </p>
                      <code className="block rounded bg-muted p-2 text-xs">
                        POST /api/v1/analyze
                      </code>
                    </div>
                    <div className="rounded border p-4">
                      <h4 className="mb-2 font-medium">Browser Extension</h4>
                      <p className="mb-3 text-sm text-muted-foreground">
                        Real-time page analysis with visual indicators
                      </p>
                      <code className="block rounded bg-muted p-2 text-xs">
                        Chrome/Firefox WebExtension
                      </code>
                    </div>
                    <div className="rounded border p-4">
                      <h4 className="mb-2 font-medium">Webhook</h4>
                      <p className="mb-3 text-sm text-muted-foreground">
                        Async processing with callback notifications
                      </p>
                      <code className="block rounded bg-muted p-2 text-xs">
                        POST /api/v1/analyze/async
                      </code>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Examples Section */}
          <TabsContent value="examples">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-indigo-500" />
                  Input/Output Examples
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Fake News Example */}
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
                  <div className="mb-2 flex items-center gap-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <Badge variant="destructive">FAKE NEWS DETECTED</Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold">Input:</h4>
                      <p className="mt-1 rounded bg-background p-2 text-sm">
                        &quot;BREAKING: Scientists confirm that 5G towers are spreading a new virus that makes people
                        magnetic. Thousands of people worldwide are now sticking to metal objects. The government
                        is covering this up!&quot;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Output:</h4>
                      <pre className="mt-1 overflow-x-auto rounded bg-background p-2 text-xs">
{`{
  "prediction": "FAKE",
  "confidence": 0.96,
  "category": "fabricated",
  "signals": [
    "sensationalist_language",
    "conspiracy_keywords",
    "unverifiable_claims",
    "no_credible_sources"
  ],
  "explanation": "Contains multiple false claims about 5G technology with no scientific basis."
}`}
                      </pre>
                    </div>
                  </div>
                </div>

                {/* Real News Example */}
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <Badge className="bg-green-600">LIKELY REAL</Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold">Input:</h4>
                      <p className="mt-1 rounded bg-background p-2 text-sm">
                        &quot;The Federal Reserve announced a 0.25 percentage point increase in interest rates on
                        Wednesday, citing persistent inflation concerns. Fed Chair Jerome Powell stated that
                        additional increases may be necessary if inflation remains above the 2% target.&quot;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Output:</h4>
                      <pre className="mt-1 overflow-x-auto rounded bg-background p-2 text-xs">
{`{
  "prediction": "REAL",
  "confidence": 0.89,
  "category": "factual_reporting",
  "signals": [
    "attributed_source",
    "specific_figures",
    "neutral_tone",
    "verifiable_entity"
  ],
  "explanation": "Contains specific, attributed information from official sources."
}`}
                      </pre>
                    </div>
                  </div>
                </div>

                {/* Satire Example */}
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
                  <div className="mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-blue-500" />
                    <Badge variant="secondary">SATIRE DETECTED</Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold">Input:</h4>
                      <p className="mt-1 rounded bg-background p-2 text-sm">
                        &quot;Area man who has never read a book in his life confident he could write a bestseller
                        if he just had the time. &apos;I&apos;ve got great ideas,&apos; says local resident who thinks
                        commas are optional.&quot;
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Output:</h4>
                      <pre className="mt-1 overflow-x-auto rounded bg-background p-2 text-xs">
{`{
  "prediction": "SATIRE",
  "confidence": 0.92,
  "category": "parody",
  "signals": [
    "humor_indicators",
    "exaggerated_claims",
    "onion_style_headline",
    "ironic_tone"
  ],
  "explanation": "Writing style matches known satire patterns (The Onion-style)."
}`}
                      </pre>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Code Section */}
          <TabsContent value="code">
            <ScrollArea className="h-[600px]">
              <div className="space-y-6 pr-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-5 w-5 text-emerald-500" />
                      Implementation Code
                    </CardTitle>
                    <CardDescription>Production-ready Python implementation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Data Preprocessing */}
                    <div>
                      <h3 className="mb-2 font-semibold">1. Data Preprocessing</h3>
                      <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
{`import re
import nltk
from typing import List
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

class TextPreprocessor:
    def __init__(self):
        nltk.download('punkt', quiet=True)
        nltk.download('stopwords', quiet=True)
        nltk.download('wordnet', quiet=True)
        self.lemmatizer = WordNetLemmatizer()
        self.stop_words = set(stopwords.words('english'))
    
    def clean_text(self, text: str) -> str:
        # Lowercase
        text = text.lower()
        # Remove URLs
        text = re.sub(r'http\\S+|www\\S+', '', text)
        # Remove HTML tags
        text = re.sub(r'<.*?>', '', text)
        # Remove special characters (keep alphanumeric and spaces)
        text = re.sub(r'[^a-zA-Z\\s]', '', text)
        # Remove extra whitespace
        text = ' '.join(text.split())
        return text
    
    def preprocess(self, text: str, remove_stopwords: bool = False) -> str:
        text = self.clean_text(text)
        tokens = word_tokenize(text)
        if remove_stopwords:
            tokens = [t for t in tokens if t not in self.stop_words]
        tokens = [self.lemmatizer.lemmatize(t) for t in tokens]
        return ' '.join(tokens)

# Usage
preprocessor = TextPreprocessor()
clean_text = preprocessor.preprocess("BREAKING: 5G causes COVID!!!")
print(clean_text)  # "breaking g cause covid"`}
                      </pre>
                    </div>

                    {/* Feature Engineering */}
                    <div>
                      <h3 className="mb-2 font-semibold">2. Feature Engineering</h3>
                      <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
{`from sklearn.feature_extraction.text import TfidfVectorizer
from textblob import TextBlob
import numpy as np

class FeatureExtractor:
    def __init__(self, max_features: int = 5000):
        self.tfidf = TfidfVectorizer(
            max_features=max_features,
            ngram_range=(1, 2),
            min_df=2,
            max_df=0.95
        )
        self.is_fitted = False
    
    def get_linguistic_features(self, text: str) -> dict:
        blob = TextBlob(text)
        words = text.split()
        return {
            'sentiment_polarity': blob.sentiment.polarity,
            'sentiment_subjectivity': blob.sentiment.subjectivity,
            'word_count': len(words),
            'avg_word_length': np.mean([len(w) for w in words]) if words else 0,
            'exclamation_count': text.count('!'),
            'question_count': text.count('?'),
            'caps_ratio': sum(1 for c in text if c.isupper()) / len(text) if text else 0
        }
    
    def fit_transform(self, texts: List[str]) -> np.ndarray:
        tfidf_features = self.tfidf.fit_transform(texts).toarray()
        linguistic = np.array([
            list(self.get_linguistic_features(t).values()) for t in texts
        ])
        self.is_fitted = True
        return np.hstack([tfidf_features, linguistic])
    
    def transform(self, texts: List[str]) -> np.ndarray:
        if not self.is_fitted:
            raise ValueError("FeatureExtractor must be fitted first")
        tfidf_features = self.tfidf.transform(texts).toarray()
        linguistic = np.array([
            list(self.get_linguistic_features(t).values()) for t in texts
        ])
        return np.hstack([tfidf_features, linguistic])`}
                      </pre>
                    </div>

                    {/* BERT Model */}
                    <div>
                      <h3 className="mb-2 font-semibold">3. BERT Classifier (Deep Learning)</h3>
                      <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
{`import torch
from torch import nn
from transformers import BertTokenizer, BertModel, AdamW
from torch.utils.data import DataLoader, Dataset

class FakeNewsDataset(Dataset):
    def __init__(self, texts, labels, tokenizer, max_len=256):
        self.texts = texts
        self.labels = labels
        self.tokenizer = tokenizer
        self.max_len = max_len
    
    def __len__(self):
        return len(self.texts)
    
    def __getitem__(self, idx):
        encoding = self.tokenizer(
            self.texts[idx],
            truncation=True,
            padding='max_length',
            max_length=self.max_len,
            return_tensors='pt'
        )
        return {
            'input_ids': encoding['input_ids'].squeeze(),
            'attention_mask': encoding['attention_mask'].squeeze(),
            'label': torch.tensor(self.labels[idx], dtype=torch.long)
        }

class BERTFakeNewsClassifier(nn.Module):
    def __init__(self, num_classes=2, dropout=0.3):
        super().__init__()
        self.bert = BertModel.from_pretrained('bert-base-uncased')
        self.dropout = nn.Dropout(dropout)
        self.classifier = nn.Linear(768, num_classes)
    
    def forward(self, input_ids, attention_mask):
        outputs = self.bert(input_ids=input_ids, attention_mask=attention_mask)
        pooled = outputs.pooler_output
        dropped = self.dropout(pooled)
        return self.classifier(dropped)

# Training Loop
def train_model(model, train_loader, epochs=3, lr=2e-5):
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    model = model.to(device)
    optimizer = AdamW(model.parameters(), lr=lr)
    criterion = nn.CrossEntropyLoss()
    
    for epoch in range(epochs):
        model.train()
        total_loss = 0
        for batch in train_loader:
            optimizer.zero_grad()
            input_ids = batch['input_ids'].to(device)
            attention_mask = batch['attention_mask'].to(device)
            labels = batch['label'].to(device)
            
            outputs = model(input_ids, attention_mask)
            loss = criterion(outputs, labels)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)
            optimizer.step()
            total_loss += loss.item()
        
        print(f"Epoch {epoch+1}, Loss: {total_loss/len(train_loader):.4f}")`}
                      </pre>
                    </div>

                    {/* FastAPI Endpoint */}
                    <div>
                      <h3 className="mb-2 font-semibold">4. FastAPI Production Endpoint</h3>
                      <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
{`from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional
import torch

app = FastAPI(title="Fake News Detection API", version="1.0.0")

class AnalyzeRequest(BaseModel):
    text: str = Field(..., min_length=10, max_length=10000)
    return_signals: bool = True

class AnalyzeResponse(BaseModel):
    prediction: str
    confidence: float
    category: str
    signals: Optional[List[str]] = None
    explanation: str

# Load model at startup
@app.on_event("startup")
async def load_model():
    global model, tokenizer
    model = BERTFakeNewsClassifier()
    model.load_state_dict(torch.load('model_weights.pt'))
    model.eval()
    tokenizer = BertTokenizer.from_pretrained('bert-base-uncased')

@app.post("/api/v1/analyze", response_model=AnalyzeResponse)
async def analyze_text(request: AnalyzeRequest):
    try:
        # Tokenize
        encoding = tokenizer(
            request.text,
            truncation=True,
            padding='max_length',
            max_length=256,
            return_tensors='pt'
        )
        
        # Inference
        with torch.no_grad():
            outputs = model(encoding['input_ids'], encoding['attention_mask'])
            probs = torch.softmax(outputs, dim=1)
            pred_class = torch.argmax(probs, dim=1).item()
            confidence = probs[0][pred_class].item()
        
        labels = ['REAL', 'FAKE']
        
        return AnalyzeResponse(
            prediction=labels[pred_class],
            confidence=round(confidence, 3),
            category="fabricated" if pred_class == 1 else "factual_reporting",
            signals=detect_signals(request.text) if request.return_signals else None,
            explanation=generate_explanation(pred_class, confidence)
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

def detect_signals(text: str) -> List[str]:
    signals = []
    if '!' in text or text.isupper():
        signals.append("sensationalist_language")
    if any(w in text.lower() for w in ['breaking', 'shocking', 'unbelievable']):
        signals.append("clickbait_keywords")
    if any(w in text.lower() for w in ['conspiracy', 'coverup', 'they dont want']):
        signals.append("conspiracy_keywords")
    return signals if signals else ["no_specific_signals"]

def generate_explanation(pred: int, conf: float) -> str:
    if pred == 1:
        return f"Content flagged as potentially fake with {conf:.0%} confidence."
    return f"Content appears credible with {conf:.0%} confidence."`}
                      </pre>
                    </div>

                    {/* Evaluation */}
                    <div>
                      <h3 className="mb-2 font-semibold">5. Evaluation Script</h3>
                      <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
{`from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, 
    f1_score, classification_report, confusion_matrix
)
import matplotlib.pyplot as plt
import seaborn as sns

def evaluate_model(y_true, y_pred, labels=['Real', 'Fake']):
    """Comprehensive model evaluation"""
    
    metrics = {
        'accuracy': accuracy_score(y_true, y_pred),
        'precision': precision_score(y_true, y_pred, average='weighted'),
        'recall': recall_score(y_true, y_pred, average='weighted'),
        'f1': f1_score(y_true, y_pred, average='weighted')
    }
    
    print("=" * 50)
    print("EVALUATION RESULTS")
    print("=" * 50)
    for metric, value in metrics.items():
        print(f"{metric.capitalize():12}: {value:.4f}")
    
    print("\\n" + "=" * 50)
    print("CLASSIFICATION REPORT")
    print("=" * 50)
    print(classification_report(y_true, y_pred, target_names=labels))
    
    # Confusion Matrix
    cm = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(8, 6))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues',
                xticklabels=labels, yticklabels=labels)
    plt.xlabel('Predicted')
    plt.ylabel('Actual')
    plt.title('Confusion Matrix')
    plt.savefig('confusion_matrix.png', dpi=150, bbox_inches='tight')
    plt.show()
    
    return metrics

# Example usage
y_true = [0, 1, 1, 0, 1, 0, 1, 1, 0, 0]
y_pred = [0, 1, 0, 0, 1, 0, 1, 1, 1, 0]
metrics = evaluate_model(y_true, y_pred)`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
