import React, { useEffect, useRef, useState } from 'react';
import { Network } from 'vis-network';
import { DataSet } from 'vis-data';
import './App.css';

function App() {
  const networkRef = useRef(null);
  const networkInstance = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [physicsEnabled, setPhysicsEnabled] = useState(true);
  const [selectedNodeRelationships, setSelectedNodeRelationships] = useState(null);
  const [activeTab, setActiveTab] = useState('ontology');
  const [requirement, setRequirement] = useState('');
  const [jiraId, setJiraId] = useState('');
  const [gherkinFormat, setGherkinFormat] = useState('');
  const [testCases, setTestCases] = useState('');
  const [generatedTestCases, setGeneratedTestCases] = useState([]);
  const [loading, setLoading] = useState(false);
  const [flashMessage, setFlashMessage] = useState('');
  const [selectedFramework, setSelectedFramework] = useState('selenium');
  const [generatedScript, setGeneratedScript] = useState('');
  const [executionResults, setExecutionResults] = useState([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [selectedTestsForExecution, setSelectedTestsForExecution] = useState([]);
  const [selectedEnvironment, setSelectedEnvironment] = useState('Development');
  const [selectedTestType, setSelectedTestType] = useState('Full regression');
  const [executionStatus, setExecutionStatus] = useState('');

  // Defects RCA states
  const [defectQuery, setDefectQuery] = useState('');
  const [defectResults, setDefectResults] = useState(null);
  const [rcaAnalysis, setRcaAnalysis] = useState(null);
  const [defectStats, setDefectStats] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedDefectFilters, setSelectedDefectFilters] = useState({
    priority: '',
    status: '',
    component: '',
    assignee: ''
  });

  // Entity metadata - Airline Digital Transformation Program
  const entityData = {
    // Core Program
    1: { 
      name: 'Digital Transformation Program', 
      type: 'program', 
      description: 'Enterprise-wide modernization initiative', 
      category: 'program',
      budget: '$450M',
      duration: '2024-2027',
      stakeholder: 'CIO & COO',
      status: 'Active'
    },

    // Projects
    2: { 
      name: 'Customer Experience Project', 
      type: 'project', 
      description: 'Modernize passenger journey', 
      category: 'project',
      budget: '$150M',
      duration: '2024-2026',
      lead: 'Sarah Chen',
      status: 'Active'
    },
    3: { 
      name: 'Operations Modernization', 
      type: 'project', 
      description: 'Flight ops & maintenance systems', 
      category: 'project',
      budget: '$180M',
      duration: '2024-2027',
      lead: 'Michael Torres',
      status: 'Active'
    },
    4: { 
      name: 'Revenue Management', 
      type: 'project', 
      description: 'Pricing & yield optimization', 
      category: 'project',
      budget: '$120M',
      duration: '2025-2027',
      lead: 'Jennifer Park',
      status: 'Planning'
    },

    // Customer Experience - Releases
    201: { 
      name: 'CX Release 1.0 - Mobile', 
      type: 'release', 
      description: 'Mobile app overhaul', 
      category: 'release',
      version: '1.0',
      date: 'Q2 2024',
      status: 'Completed'
    },
    202: { 
      name: 'CX Release 2.0 - Self-Service', 
      type: 'release', 
      description: 'Kiosk & web check-in', 
      category: 'release',
      version: '2.0',
      date: 'Q4 2024',
      status: 'In Progress'
    },
    203: { 
      name: 'CX Release 3.0 - Personalization', 
      type: 'release', 
      description: 'AI-driven recommendations', 
      category: 'release',
      version: '3.0',
      date: 'Q2 2025',
      status: 'Planning'
    },

    // Operations - Releases
    301: { 
      name: 'OPS Release 1.0 - Fleet Tracking', 
      type: 'release', 
      description: 'Real-time aircraft monitoring', 
      category: 'release',
      version: '1.0',
      date: 'Q3 2024',
      status: 'Completed'
    },
    302: { 
      name: 'OPS Release 2.0 - Crew Management', 
      type: 'release', 
      description: 'Crew scheduling system', 
      category: 'release',
      version: '2.0',
      date: 'Q1 2025',
      status: 'In Progress'
    },
    303: { 
      name: 'OPS Release 3.0 - Predictive Maintenance', 
      type: 'release', 
      description: 'AI maintenance forecasting', 
      category: 'release',
      version: '3.0',
      date: 'Q3 2025',
      status: 'Planning'
    },

    // Revenue Management - Releases
    401: { 
      name: 'REV Release 1.0 - Dynamic Pricing', 
      type: 'release', 
      description: 'Real-time fare optimization', 
      category: 'release',
      version: '1.0',
      date: 'Q2 2025',
      status: 'Planning'
    },
    402: { 
      name: 'REV Release 2.0 - Ancillary Revenue', 
      type: 'release', 
      description: 'Upsell & cross-sell engine', 
      category: 'release',
      version: '2.0',
      date: 'Q4 2025',
      status: 'Planning'
    },

    // Epics - Customer Experience
    2001: { 
      name: 'Epic: Mobile Booking Redesign', 
      type: 'epic', 
      description: 'Streamlined 3-step booking', 
      category: 'epic',
      points: 89,
      priority: 'High'
    },
    2002: { 
      name: 'Epic: Biometric Boarding', 
      type: 'epic', 
      description: 'Face recognition at gates', 
      category: 'epic',
      points: 144,
      priority: 'High'
    },
    2003: { 
      name: 'Epic: Real-time Notifications', 
      type: 'epic', 
      description: 'Push alerts for flight status', 
      category: 'epic',
      points: 55,
      priority: 'Medium'
    },
    2004: { 
      name: 'Epic: Baggage Tracking', 
      type: 'epic', 
      description: 'RFID luggage monitoring', 
      category: 'epic',
      points: 89,
      priority: 'High'
    },
    2005: { 
      name: 'Epic: Loyalty Integration', 
      type: 'epic', 
      description: 'Unified rewards experience', 
      category: 'epic',
      points: 144,
      priority: 'High'
    },

    // Epics - Operations
    3001: { 
      name: 'Epic: Aircraft IoT Sensors', 
      type: 'epic', 
      description: '5000+ sensors per aircraft', 
      category: 'epic',
      points: 233,
      priority: 'Critical'
    },
    3002: { 
      name: 'Epic: Flight Planning Optimization', 
      type: 'epic', 
      description: 'AI route & fuel optimization', 
      category: 'epic',
      points: 144,
      priority: 'High'
    },
    3003: { 
      name: 'Epic: Crew Scheduling AI', 
      type: 'epic', 
      description: 'Auto-schedule 15K crew', 
      category: 'epic',
      points: 233,
      priority: 'Critical'
    },
    3004: { 
      name: 'Epic: Maintenance Prediction', 
      type: 'epic', 
      description: 'ML failure forecasting', 
      category: 'epic',
      points: 377,
      priority: 'Critical'
    },

    // Epics - Revenue
    4001: { 
      name: 'Epic: Dynamic Pricing Engine', 
      type: 'epic', 
      description: 'Real-time market-based pricing', 
      category: 'epic',
      points: 233,
      priority: 'Critical'
    },
    4002: { 
      name: 'Epic: Ancillary Recommendation', 
      type: 'epic', 
      description: 'Personalized upsell offers', 
      category: 'epic',
      points: 144,
      priority: 'High'
    },

    // User Stories - Sample from Epics
    20001: { 
      name: 'Story: One-tap Flight Search', 
      type: 'story', 
      description: 'As passenger, quick search', 
      category: 'story',
      points: 8,
      assignee: 'Dev Team A'
    },
    20002: { 
      name: 'Story: Seat Map Visualization', 
      type: 'story', 
      description: 'As passenger, see available seats', 
      category: 'story',
      points: 13,
      assignee: 'Dev Team A'
    },
    20003: { 
      name: 'Story: Payment Integration', 
      type: 'story', 
      description: 'As passenger, pay securely', 
      category: 'story',
      points: 21,
      assignee: 'Dev Team B'
    },
    20004: { 
      name: 'Story: Face Enrollment', 
      type: 'story', 
      description: 'As passenger, enroll biometrics', 
      category: 'story',
      points: 21,
      assignee: 'Dev Team C'
    },
    20005: { 
      name: 'Story: Gate Authentication', 
      type: 'story', 
      description: 'As agent, verify passenger face', 
      category: 'story',
      points: 34,
      assignee: 'Dev Team C'
    },
    30001: { 
      name: 'Story: Sensor Data Ingestion', 
      type: 'story', 
      description: 'As system, collect IoT data', 
      category: 'story',
      points: 34,
      assignee: 'Platform Team'
    },
    30002: { 
      name: 'Story: Real-time Dashboard', 
      type: 'story', 
      description: 'As ops manager, view fleet status', 
      category: 'story',
      points: 21,
      assignee: 'Dev Team D'
    },
    30003: { 
      name: 'Story: Crew Preference Engine', 
      type: 'story', 
      description: 'As crew, set preferences', 
      category: 'story',
      points: 13,
      assignee: 'Dev Team E'
    },
    30004: { 
      name: 'Story: Auto-schedule Algorithm', 
      type: 'story', 
      description: 'As system, optimize schedules', 
      category: 'story',
      points: 55,
      assignee: 'ML Team'
    },

    // Defects
    50001: { 
      name: 'Bug: Payment Gateway Timeout', 
      type: 'defect', 
      description: 'Timeout after 30s during peak', 
      category: 'defect',
      severity: 'Critical',
      status: 'Open'
    },
    50002: { 
      name: 'Bug: Seat Selection Lag', 
      type: 'defect', 
      description: 'Slow rendering on iPad', 
      category: 'defect',
      severity: 'High',
      status: 'In Progress'
    },
    50003: { 
      name: 'Bug: Biometric False Reject', 
      type: 'defect', 
      description: '5% false rejection rate', 
      category: 'defect',
      severity: 'High',
      status: 'Open'
    },
    50004: { 
      name: 'Bug: Sensor Data Loss', 
      type: 'defect', 
      description: 'Intermittent connectivity', 
      category: 'defect',
      severity: 'Critical',
      status: 'In Progress'
    },
    50005: { 
      name: 'Bug: Crew Schedule Conflict', 
      type: 'defect', 
      description: 'Double-booking errors', 
      category: 'defect',
      severity: 'Critical',
      status: 'Open'
    },
  };

  // Function to get relationships for a node
  const getNodeRelationships = (nodeId, edges, entityData) => {
    const relationships = {
      contains: [],
      containedBy: [],
      dependsOn: [],
      dependedOnBy: [],
      blocks: [],
      blockedBy: [],
      includes: [],
      includedBy: [],
      releases: [],
      releasedBy: []
    };

    // Get all edges from the DataSet
    const allEdges = edges.get();

    allEdges.forEach(edge => {
      if (edge.from === parseInt(nodeId)) {
        // Outgoing relationships
        const targetEntity = entityData[edge.to];
        if (!targetEntity) return;
        
        const relationshipInfo = {
          id: edge.to,
          name: targetEntity.name,
          type: targetEntity.type
        };

        if (edge.label === 'contains') {
          relationships.contains.push(relationshipInfo);
        } else if (edge.label === 'depends_on') {
          relationships.dependsOn.push(relationshipInfo);
        } else if (edge.label === 'blocks') {
          relationships.blocks.push(relationshipInfo);
        } else if (edge.label === 'includes') {
          relationships.includes.push(relationshipInfo);
        } else if (edge.label === 'releases') {
          relationships.releases.push(relationshipInfo);
        }
      } else if (edge.to === parseInt(nodeId)) {
        // Incoming relationships
        const sourceEntity = entityData[edge.from];
        if (!sourceEntity) return;
        
        const relationshipInfo = {
          id: edge.from,
          name: sourceEntity.name,
          type: sourceEntity.type
        };

        if (edge.label === 'contains') {
          relationships.containedBy.push(relationshipInfo);
        } else if (edge.label === 'depends_on') {
          relationships.dependedOnBy.push(relationshipInfo);
        } else if (edge.label === 'blocks') {
          relationships.blockedBy.push(relationshipInfo);
        } else if (edge.label === 'includes') {
          relationships.includedBy.push(relationshipInfo);
        } else if (edge.label === 'releases') {
          relationships.releasedBy.push(relationshipInfo);
        }
      }
    });

    return relationships;
  };

  // Function to generate realistic requirements based on JIRA ID
  const generateRealisticRequirement = (jiraId) => {
    const requirementTemplates = [
      {
        title: "Customer Login Feature",
        description: "The system shall allow customers to log in using their email and password to access their account dashboard.",
        acceptanceCriteria: [
          "Users can enter valid email and password",
          "System validates credentials against database",
          "Successful login redirects to dashboard",
          "Failed login shows appropriate error message"
        ]
      },
      {
        title: "Flight Search and Booking",
        description: "The system shall enable customers to search for available flights by origin, destination, and travel dates, and proceed with booking.",
        acceptanceCriteria: [
          "Users can search flights by origin, destination, and dates",
          "System displays available flights with pricing",
          "Users can select flight and proceed to booking",
          "Booking confirmation is sent via email"
        ]
      },
      {
        title: "Real-time Flight Status Notifications",
        description: "The system shall send push notifications to passengers regarding flight delays, gate changes, and boarding calls.",
        acceptanceCriteria: [
          "System monitors flight status in real-time",
          "Notifications sent within 2 minutes of status change",
          "Users can customize notification preferences",
          "Notifications include flight number and updated information"
        ]
      },
      {
        title: "Baggage Tracking Integration",
        description: "The system shall provide real-time baggage location tracking using RFID technology for checked luggage.",
        acceptanceCriteria: [
          "RFID tags scanned at each checkpoint",
          "Passengers can view baggage location in mobile app",
          "System alerts if baggage is delayed or misrouted",
          "Integration with airport baggage handling systems"
        ]
      },
      {
        title: "Loyalty Points Redemption",
        description: "The system shall allow frequent flyer members to redeem loyalty points for flight upgrades, purchases, and partner offers.",
        acceptanceCriteria: [
          "Display available points balance",
          "Show redemption options with point values",
          "Process point redemption transactions",
          "Update points balance in real-time"
        ]
      },
      {
        title: "Self-Service Check-in Kiosk",
        description: "The system shall enable passengers to check-in, select seats, and print boarding passes at airport kiosks without agent assistance.",
        acceptanceCriteria: [
          "Passengers can scan passport or enter booking reference",
          "Display available seats for selection",
          "Print boarding passes and baggage tags",
          "Support multiple languages"
        ]
      },
      {
        title: "Biometric Boarding Pass",
        description: "The system shall use facial recognition technology to verify passenger identity at boarding gates without physical boarding passes.",
        acceptanceCriteria: [
          "Passengers enroll biometric data during check-in",
          "System matches face with stored biometric template",
          "Boarding gate cameras authenticate passengers",
          "Fallback to traditional boarding pass if biometric fails"
        ]
      },
      {
        title: "Dynamic Pricing Engine",
        description: "The system shall automatically adjust ticket prices based on demand, seat availability, competitor pricing, and booking patterns.",
        acceptanceCriteria: [
          "Real-time monitoring of seat inventory",
          "Price adjustments occur every 15 minutes",
          "Integration with competitor fare data",
          "Revenue optimization algorithms applied"
        ]
      },
      {
        title: "Crew Scheduling Optimization",
        description: "The system shall automatically generate optimal crew schedules considering regulations, preferences, and operational constraints.",
        acceptanceCriteria: [
          "Comply with FAA duty time regulations",
          "Consider crew member preferences and seniority",
          "Minimize deadhead flights and hotel costs",
          "Handle schedule disruptions and real-time changes"
        ]
      },
      {
        title: "Predictive Maintenance System",
        description: "The system shall analyze aircraft sensor data to predict component failures and schedule maintenance before issues occur.",
        acceptanceCriteria: [
          "Collect data from 5000+ aircraft sensors",
          "ML models predict failures with 85% accuracy",
          "Generate maintenance work orders automatically",
          "Reduce unscheduled maintenance by 30%"
        ]
      },
      {
        title: "Ancillary Revenue Recommendations",
        description: "The system shall provide personalized upsell recommendations for seat upgrades, extra baggage, and in-flight services.",
        acceptanceCriteria: [
          "Analyze passenger booking history and preferences",
          "Display targeted offers during booking flow",
          "Track conversion rates and revenue impact",
          "A/B test different recommendation strategies"
        ]
      },
      {
        title: "Multi-Channel Customer Support",
        description: "The system shall provide integrated customer support across chat, email, phone, and social media channels with unified ticket tracking.",
        acceptanceCriteria: [
          "Single view of customer interactions across channels",
          "AI chatbot handles common inquiries",
          "Escalation to human agents when needed",
          "Response time SLA tracking and reporting"
        ]
      },
      {
        title: "Aircraft Fleet Monitoring Dashboard",
        description: "The system shall provide real-time visibility into aircraft location, maintenance status, and operational metrics for fleet managers.",
        acceptanceCriteria: [
          "Live map showing all aircraft positions",
          "Color-coded status indicators (operational, maintenance, grounded)",
          "Drill-down capability for detailed aircraft data",
          "Alert notifications for critical issues"
        ]
      },
      {
        title: "Passenger Profile Management",
        description: "The system shall maintain comprehensive passenger profiles including preferences, travel history, and special assistance requirements.",
        acceptanceCriteria: [
          "Store meal preferences, seat preferences, special needs",
          "GDPR-compliant data storage and access controls",
          "Passengers can update profile via mobile app or web",
          "Profile data shared across booking systems"
        ]
      },
      {
        title: "Fuel Optimization Module",
        description: "The system shall calculate optimal fuel loads considering route, weather, payload, and alternate airports to minimize costs.",
        acceptanceCriteria: [
          "Integration with weather forecast systems",
          "Real-time weight and balance calculations",
          "Consider fuel prices at different airports",
          "Reduce fuel costs by 5-7% annually"
        ]
      }
    ];

    // Select a random requirement
    const selectedTemplate = requirementTemplates[Math.floor(Math.random() * requirementTemplates.length)];
    
    // Generate additional random details
    const priorities = ["High", "Medium", "Critical", "Low"];
    const statuses = ["Open", "In Progress", "Ready for Review", "In Development"];
    const reporters = ["Sarah Chen", "Michael Torres", "Jennifer Park", "David Kim", "Emma Wilson", "James Rodriguez"];
    const assignees = ["Dev Team A", "Dev Team B", "Dev Team C", "Platform Team", "ML Team", "Integration Team"];
    
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const reporter = reporters[Math.floor(Math.random() * reporters.length)];
    const assignee = assignees[Math.floor(Math.random() * assignees.length)];
    const storyPoints = [5, 8, 13, 21, 34][Math.floor(Math.random() * 5)];
    
    // Format the requirement
    return `JIRA ID: ${jiraId}
Title: ${selectedTemplate.title}
Status: ${status}
Priority: ${priority}
Reporter: ${reporter}
Assignee: ${assignee}
Story Points: ${storyPoints}

Description:
${selectedTemplate.description}

Acceptance Criteria:
${selectedTemplate.acceptanceCriteria.map((criteria, idx) => `${idx + 1}. ${criteria}`).join('\n')}

Labels: digital-transformation, ${selectedTemplate.title.toLowerCase().includes('predictive') || selectedTemplate.title.toLowerCase().includes('dynamic') ? 'ai-ml' : 'feature'}
Sprint: Sprint ${Math.floor(Math.random() * 12) + 1}`;
  };

  // Function to generate Gherkin format based on requirement
  const generateGherkinFromRequirement = (requirementText) => {
    // Parse the requirement to extract title and acceptance criteria
    const titleMatch = requirementText.match(/Title: (.+)/);
    const title = titleMatch ? titleMatch[1] : 'Feature';
    
    const acceptanceCriteriaMatch = requirementText.match(/Acceptance Criteria:\n([\s\S]+?)(?:\n\nLabels:|$)/);
    const acceptanceCriteria = acceptanceCriteriaMatch ? acceptanceCriteriaMatch[1].trim() : '';
    
    // Generate user story format
    let userStory = '';
    if (title.includes('Login')) {
      userStory = `As a registered customer
  I want to log in to my account
  So that I can access my dashboard`;
    } else if (title.includes('Flight Search') || title.includes('Booking')) {
      userStory = `As a passenger
  I want to search and book flights
  So that I can plan my travel`;
    } else if (title.includes('Notification')) {
      userStory = `As a passenger
  I want to receive real-time flight notifications
  So that I can stay informed about my flight status`;
    } else if (title.includes('Baggage')) {
      userStory = `As a passenger
  I want to track my checked baggage
  So that I know where my luggage is at all times`;
    } else if (title.includes('Loyalty') || title.includes('Points')) {
      userStory = `As a frequent flyer member
  I want to redeem my loyalty points
  So that I can get rewards and upgrades`;
    } else if (title.includes('Check-in') || title.includes('Kiosk')) {
      userStory = `As a passenger
  I want to check-in using a self-service kiosk
  So that I can save time at the airport`;
    } else if (title.includes('Biometric') || title.includes('Boarding')) {
      userStory = `As a passenger
  I want to board using biometric verification
  So that I can have a seamless boarding experience`;
    } else if (title.includes('Pricing')) {
      userStory = `As a revenue manager
  I want the system to dynamically adjust ticket prices
  So that we can maximize revenue based on demand`;
    } else if (title.includes('Crew') || title.includes('Scheduling')) {
      userStory = `As a crew scheduler
  I want the system to optimize crew schedules
  So that we can comply with regulations and minimize costs`;
    } else if (title.includes('Maintenance') || title.includes('Predictive')) {
      userStory = `As a maintenance manager
  I want to predict component failures
  So that we can schedule maintenance proactively`;
    } else if (title.includes('Ancillary') || title.includes('Revenue')) {
      userStory = `As a passenger
  I want to see personalized upsell offers
  So that I can enhance my travel experience`;
    } else if (title.includes('Support') || title.includes('Customer')) {
      userStory = `As a customer
  I want to contact support through multiple channels
  So that I can get help when I need it`;
    } else if (title.includes('Fleet') || title.includes('Dashboard')) {
      userStory = `As a fleet manager
  I want to monitor all aircraft in real-time
  So that I can manage operations effectively`;
    } else if (title.includes('Profile') || title.includes('Passenger')) {
      userStory = `As a passenger
  I want to manage my travel profile
  So that my preferences are saved for future bookings`;
    } else if (title.includes('Fuel')) {
      userStory = `As a flight operations manager
  I want to optimize fuel loads
  So that we can reduce costs and improve efficiency`;
    } else {
      userStory = `As a user
  I want to use this feature
  So that I can accomplish my goal`;
    }
    
    // Convert acceptance criteria to scenarios
    const criteriaLines = acceptanceCriteria.split('\n').filter(line => line.trim());
    const scenarios = criteriaLines.map((criteria, index) => {
      const cleanCriteria = criteria.replace(/^\d+\.\s*/, '').trim();
      
      return `Scenario ${index + 1}: ${cleanCriteria}
  Given the user is authenticated
  When the user performs the required action
  Then ${cleanCriteria.toLowerCase()}`;
    }).join('\n\n');
    
    return `Feature: ${title}
  ${userStory}

${scenarios}`;
  };

  // Combined function to handle requirements management workflow
  const handleRequirementsManagement = async () => {
    if (!jiraId.trim()) {
      alert('Please enter a JIRA ID');
      return;
    }
    
    setLoading(true);
    setRequirement('');
    setGherkinFormat('');
    
    // Step 1: Retrieve requirement
    setFlashMessage('🔍 Calling Requirement Retrieval Agent...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFlashMessage(`📥 Fetching requirement for ${jiraId}...`);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const generatedRequirement = generateRealisticRequirement(jiraId);
    setRequirement(generatedRequirement);
    
    setFlashMessage('✅ Requirement retrieved successfully!');
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Step 2: Format to Gherkin
    setFlashMessage('🤖 Calling Requirement Formatting Agent...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFlashMessage('✍️ Converting requirement to Gherkin format...');
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const gherkin = generateGherkinFromRequirement(generatedRequirement);
    setGherkinFormat(gherkin);
    
    setFlashMessage('✅ Requirement formatted successfully!');
    
    setTimeout(() => {
      setFlashMessage('');
      setLoading(false);
    }, 1500);
  };

  // Function to update JIRA with Gherkin format
  const handleUpdateJira = async () => {
    if (!gherkinFormat) {
      alert('Please generate Gherkin format first');
      return;
    }
    
    setLoading(true);
    setFlashMessage(`📝 Updating JIRA ${jiraId}...`);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setFlashMessage(`✅ JIRA description updated successfully!`);
    
    setTimeout(() => {
      setFlashMessage('');
      setLoading(false);
    }, 2000);
  };

  // Function to generate test cases
  const handleGenerateTestCases = async () => {
    if (!requirement) {
      alert('Please retrieve a requirement from the Requirements Management tab first');
      return;
    }
    
    setLoading(true);
    setFlashMessage('🤖 Calling Test Case Generation Agent...');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFlashMessage('🧪 Analyzing requirements and generating comprehensive test cases...');
    
    await new Promise(resolve => setTimeout(resolve, 1800));
    
    // Parse requirement to extract key information
    const titleMatch = requirement.match(/Title: (.+)/);
    const title = titleMatch ? titleMatch[1] : 'Feature';
    
    const acceptanceCriteriaMatch = requirement.match(/Acceptance Criteria:\n([\s\S]+?)(?:\n\nLabels:|$)/);
    const acceptanceCriteria = acceptanceCriteriaMatch ? acceptanceCriteriaMatch[1].trim() : '';
    const criteriaLines = acceptanceCriteria.split('\n').filter(line => line.trim());
    
    // Generate test cases based on requirement
    const cases = [];
    let testCaseId = 1;
    
    // Generate positive test cases from acceptance criteria
    criteriaLines.forEach((criteria, index) => {
      const cleanCriteria = criteria.replace(/^\d+\.\s*/, '').trim();
      cases.push({
        id: testCaseId++,
        type: 'Positive',
        title: `Verify ${cleanCriteria.toLowerCase()}`,
        steps: `1. Navigate to ${title.toLowerCase()} feature\n2. Perform action to ${cleanCriteria.toLowerCase()}\n3. Verify the expected behavior`,
        expected: `${cleanCriteria} should work as expected`,
        priority: 'High'
      });
    });
    
    // Generate negative test cases
    if (title.includes('Login') || title.includes('Authentication')) {
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify login fails with invalid email format',
        steps: '1. Navigate to login page\n2. Enter invalid email format (e.g., "user@invalid")\n3. Enter valid password\n4. Click Login button',
        expected: 'Error message displayed: "Please enter a valid email address"',
        priority: 'High'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify login fails with wrong password',
        steps: '1. Navigate to login page\n2. Enter valid email\n3. Enter incorrect password\n4. Click Login button',
        expected: 'Error message displayed: "Invalid credentials. Please try again"',
        priority: 'High'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify login fails with empty fields',
        steps: '1. Navigate to login page\n2. Leave email and password fields empty\n3. Click Login button',
        expected: 'Error messages displayed for required fields',
        priority: 'Medium'
      });
    } else if (title.includes('Flight') || title.includes('Booking')) {
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify booking fails with past date',
        steps: '1. Navigate to flight search\n2. Select origin and destination\n3. Enter a past date\n4. Click Search',
        expected: 'Error message: "Please select a future date"',
        priority: 'High'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify booking fails with same origin and destination',
        steps: '1. Navigate to flight search\n2. Select same city for origin and destination\n3. Enter travel dates\n4. Click Search',
        expected: 'Error message: "Origin and destination cannot be the same"',
        priority: 'Medium'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify booking fails with invalid payment information',
        steps: '1. Complete flight selection\n2. Proceed to payment\n3. Enter invalid credit card number\n4. Click Submit',
        expected: 'Error message: "Invalid payment information"',
        priority: 'High'
      });
    } else if (title.includes('Notification') || title.includes('Alert')) {
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify notification is not sent for disabled preferences',
        steps: '1. Navigate to notification settings\n2. Disable flight status notifications\n3. Trigger a flight status change\n4. Check for notifications',
        expected: 'No notification should be received',
        priority: 'Medium'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify notification fails gracefully with invalid device token',
        steps: '1. Simulate invalid device token\n2. Trigger notification event\n3. Check system logs',
        expected: 'Error logged but system continues functioning',
        priority: 'Low'
      });
    } else if (title.includes('Baggage') || title.includes('Tracking')) {
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify tracking fails with invalid baggage tag number',
        steps: '1. Navigate to baggage tracking\n2. Enter non-existent baggage tag number\n3. Click Track',
        expected: 'Error message: "Baggage not found. Please check the tag number"',
        priority: 'High'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: 'Verify tracking handles unscanned baggage',
        steps: '1. Check recently checked baggage\n2. Attempt to track before first scan\n3. Verify response',
        expected: 'Message: "Baggage information will be available shortly"',
        priority: 'Medium'
      });
    } else {
      // Generic negative test cases
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: `Verify ${title.toLowerCase()} handles invalid input`,
        steps: '1. Navigate to the feature\n2. Enter invalid or malformed data\n3. Attempt to submit\n4. Verify error handling',
        expected: 'Appropriate error message displayed and data not processed',
        priority: 'High'
      });
      cases.push({
        id: testCaseId++,
        type: 'Negative',
        title: `Verify ${title.toLowerCase()} handles unauthorized access`,
        steps: '1. Log out or use unauthorized account\n2. Attempt to access the feature\n3. Verify access control',
        expected: 'Access denied message or redirect to login page',
        priority: 'High'
      });
    }
    
    // Generate edge case test cases
    cases.push({
      id: testCaseId++,
      type: 'Edge Case',
      title: `Verify ${title.toLowerCase()} handles maximum input length`,
      steps: '1. Navigate to the feature\n2. Enter maximum allowed characters in text fields\n3. Submit the form\n4. Verify processing',
      expected: 'System accepts and processes maximum length input correctly',
      priority: 'Medium'
    });
    
    cases.push({
      id: testCaseId++,
      type: 'Edge Case',
      title: `Verify ${title.toLowerCase()} handles special characters`,
      steps: '1. Navigate to the feature\n2. Enter special characters (e.g., @, #, $, %, &, *)\n3. Submit the form\n4. Verify handling',
      expected: 'Special characters either accepted correctly or appropriate validation message shown',
      priority: 'Medium'
    });
    
    cases.push({
      id: testCaseId++,
      type: 'Edge Case',
      title: `Verify ${title.toLowerCase()} handles concurrent user actions`,
      steps: '1. Open feature in multiple browser tabs\n2. Perform simultaneous actions\n3. Verify data consistency\n4. Check for conflicts',
      expected: 'System handles concurrent access without data corruption',
      priority: 'High'
    });
    
    cases.push({
      id: testCaseId++,
      type: 'Edge Case',
      title: `Verify ${title.toLowerCase()} performance under load`,
      steps: '1. Simulate multiple users accessing the feature\n2. Monitor response times\n3. Verify system stability\n4. Check resource usage',
      expected: 'System maintains acceptable performance under expected load',
      priority: 'Medium'
    });
    
    if (title.includes('Payment') || title.includes('Transaction')) {
      cases.push({
        id: testCaseId++,
        type: 'Edge Case',
        title: 'Verify payment handles network timeout',
        steps: '1. Initiate payment transaction\n2. Simulate network timeout during processing\n3. Verify transaction state\n4. Check for duplicate charges',
        expected: 'Transaction properly rolled back or completed without duplication',
        priority: 'Critical'
      });
    }
    
    if (title.includes('Search') || title.includes('Query')) {
      cases.push({
        id: testCaseId++,
        type: 'Edge Case',
        title: 'Verify search handles empty result set',
        steps: '1. Navigate to search feature\n2. Enter search criteria with no matches\n3. Submit search\n4. Verify response',
        expected: 'User-friendly "No results found" message displayed',
        priority: 'Low'
      });
    }
    
    setGeneratedTestCases(cases);
    setFlashMessage(`✅ Generated ${cases.length} test cases (Positive: ${cases.filter(c => c.type === 'Positive').length}, Negative: ${cases.filter(c => c.type === 'Negative').length}, Edge Cases: ${cases.filter(c => c.type === 'Edge Case').length})!`);
    
    setTimeout(() => {
      setFlashMessage('');
      setLoading(false);
    }, 2000);
  };

  // Function to generate test scripts
  const handleGenerateTestScript = async () => {
    if (generatedTestCases.length === 0) {
      alert('Please generate test cases first');
      return;
    }
    
    setLoading(true);
    setFlashMessage('🤖 Calling Test Script Generation Agent...');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    setFlashMessage(`⚙️ Generating ${selectedFramework.toUpperCase()} test script...`);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    let script = '';
    
    // Helper function to convert test case title to method name
    const toMethodName = (title) => {
      return title
        .toLowerCase()
        .replace(/^verify\s+/i, 'test_')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '');
    };
    
    // Helper function to convert test case title to camelCase for JavaScript
    const toCamelCase = (title) => {
      return title
        .replace(/^verify\s+/i, '')
        .replace(/[^a-z0-9]+/gi, ' ')
        .split(' ')
        .map((word, index) => {
          if (index === 0) return word.toLowerCase();
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
    };
    
    // Helper to generate Selenium locators and actions
    const generateSeleniumCode = (testCase) => {
      const steps = testCase.steps.split('\n').map(s => s.trim()).filter(s => s);
      let code = [];
      
      steps.forEach((step, idx) => {
        const stepLower = step.toLowerCase();
        
        if (stepLower.includes('navigate') || stepLower.includes('open')) {
          code.push(`        # ${step}`);
          code.push(`        driver.get("https://example.com/app")`);
        } else if (stepLower.includes('enter') || stepLower.includes('input') || stepLower.includes('type')) {
          const field = stepLower.includes('email') ? 'email' : 
                       stepLower.includes('password') ? 'password' :
                       stepLower.includes('search') ? 'search' : 'input_field';
          code.push(`        # ${step}`);
          code.push(`        ${field}_input = self.wait.until(`);
          code.push(`            EC.presence_of_element_located((By.ID, "${field}"))`);
          code.push(`        )`);
          code.push(`        ${field}_input.clear()`);
          code.push(`        ${field}_input.send_keys("test_value")`);
        } else if (stepLower.includes('click') || stepLower.includes('select') || stepLower.includes('submit')) {
          const button = stepLower.includes('login') ? 'login_btn' :
                        stepLower.includes('search') ? 'search_btn' :
                        stepLower.includes('submit') ? 'submit_btn' : 'action_btn';
          code.push(`        # ${step}`);
          code.push(`        ${button} = self.wait.until(`);
          code.push(`            EC.element_to_be_clickable((By.ID, "${button}"))`);
          code.push(`        )`);
          code.push(`        ${button}.click()`);
        } else if (stepLower.includes('verify') || stepLower.includes('check')) {
          code.push(`        # ${step}`);
          code.push(`        # Verification will be done after all steps`);
        } else {
          code.push(`        # ${step}`);
          code.push(`        time.sleep(1)  # Wait for action to complete`);
        }
      });
      
      // Add assertions based on expected result
      const expectedLower = testCase.expected.toLowerCase();
      if (expectedLower.includes('error') || expectedLower.includes('message')) {
        code.push(`        `);
        code.push(`        # Verify expected result: ${testCase.expected}`);
        code.push(`        error_message = self.wait.until(`);
        code.push(`            EC.presence_of_element_located((By.CLASS_NAME, "error-message"))`);
        code.push(`        )`);
        code.push(`        self.assertTrue(error_message.is_displayed())`);
        code.push(`        print(f"✓ Test passed: ${testCase.title}")`);
      } else if (expectedLower.includes('redirect') || expectedLower.includes('dashboard')) {
        code.push(`        `);
        code.push(`        # Verify expected result: ${testCase.expected}`);
        code.push(`        self.wait.until(EC.url_contains("dashboard"))`);
        code.push(`        self.assertIn("dashboard", driver.current_url)`);
        code.push(`        print(f"✓ Test passed: ${testCase.title}")`);
      } else {
        code.push(`        `);
        code.push(`        # Verify expected result: ${testCase.expected}`);
        code.push(`        success_element = self.wait.until(`);
        code.push(`            EC.presence_of_element_located((By.ID, "result"))`);
        code.push(`        )`);
        code.push(`        self.assertTrue(success_element.is_displayed())`);
        code.push(`        print(f"✓ Test passed: ${testCase.title}")`);
      }
      
      return code.join('\n');
    };
    
    // Helper to generate Playwright code
    const generatePlaywrightCode = (testCase) => {
      const steps = testCase.steps.split('\n').map(s => s.trim()).filter(s => s);
      let code = [];
      
      steps.forEach((step, idx) => {
        const stepLower = step.toLowerCase();
        
        if (stepLower.includes('navigate') || stepLower.includes('open')) {
          code.push(`  // ${step}`);
          code.push(`  await page.goto('https://example.com/app');`);
        } else if (stepLower.includes('enter') || stepLower.includes('input') || stepLower.includes('type')) {
          const field = stepLower.includes('email') ? 'email' : 
                       stepLower.includes('password') ? 'password' :
                       stepLower.includes('search') ? 'search' : 'input-field';
          code.push(`  // ${step}`);
          code.push(`  await page.fill('#${field}', 'test_value');`);
        } else if (stepLower.includes('click') || stepLower.includes('select') || stepLower.includes('submit')) {
          const button = stepLower.includes('login') ? 'login-btn' :
                        stepLower.includes('search') ? 'search-btn' :
                        stepLower.includes('submit') ? 'submit-btn' : 'action-btn';
          code.push(`  // ${step}`);
          code.push(`  await page.click('#${button}');`);
        } else {
          code.push(`  // ${step}`);
          code.push(`  await page.waitForTimeout(1000);`);
        }
      });
      
      // Add assertions based on expected result
      const expectedLower = testCase.expected.toLowerCase();
      if (expectedLower.includes('error') || expectedLower.includes('message')) {
        code.push(`  `);
        code.push(`  // Verify expected result: ${testCase.expected}`);
        code.push(`  const errorMessage = await page.locator('.error-message');`);
        code.push(`  await expect(errorMessage).toBeVisible();`);
        code.push(`  console.log('✓ Test passed: ${testCase.title}');`);
      } else if (expectedLower.includes('redirect') || expectedLower.includes('dashboard')) {
        code.push(`  `);
        code.push(`  // Verify expected result: ${testCase.expected}`);
        code.push(`  await expect(page).toHaveURL(/.*dashboard/);`);
        code.push(`  console.log('✓ Test passed: ${testCase.title}');`);
      } else {
        code.push(`  `);
        code.push(`  // Verify expected result: ${testCase.expected}`);
        code.push(`  const resultElement = await page.locator('#result');`);
        code.push(`  await expect(resultElement).toBeVisible();`);
        code.push(`  console.log('✓ Test passed: ${testCase.title}');`);
      }
      
      return code.join('\n');
    };
    
    switch(selectedFramework) {
      case 'selenium':
        script = `from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException
import unittest
import time

class TestGeneratedTestCases(unittest.TestCase):
    """
    Auto-generated test suite from requirements
    Generated ${generatedTestCases.length} test cases
    Framework: Selenium WebDriver with Python
    """
    
    def setUp(self):
        """Set up test environment before each test"""
        self.driver = webdriver.Chrome()
        self.driver.maximize_window()
        self.driver.implicitly_wait(10)
        self.wait = WebDriverWait(self.driver, 10)
    
${generatedTestCases.map((testCase) => {
  const methodName = toMethodName(testCase.title);
  
  return `    def ${methodName}(self):
        """
        Test Case ID: TC-${testCase.id}
        Title: ${testCase.title}
        Type: ${testCase.type}
        Priority: ${testCase.priority}
        
        Expected Result: ${testCase.expected}
        """
        driver = self.driver
        
${generateSeleniumCode(testCase)}
`;
}).join('\n')}
    
    def tearDown(self):
        """Clean up after each test"""
        if self.driver:
            self.driver.quit()

if __name__ == "__main__":
    # Run tests with verbosity
    unittest.main(verbosity=2)`;
        break;
        
      case 'playwright':
        script = `import { test, expect } from '@playwright/test';

/**
 * Auto-generated test suite from requirements
 * Generated ${generatedTestCases.length} test cases
 * Framework: Playwright with JavaScript
 */

${generatedTestCases.map((testCase) => {
  const testName = testCase.title;
  
  return `test('${testName}', async ({ page }) => {
  /**
   * Test Case ID: TC-${testCase.id}
   * Type: ${testCase.type}
   * Priority: ${testCase.priority}
   * Expected Result: ${testCase.expected}
   */
  
${generatePlaywrightCode(testCase)}
});
`;
}).join('\n')}

// Test configuration
test.setTimeout(30000); // 30 seconds timeout per test
`;
        break;
        
      case 'pyspark':
        script = `from pyspark.sql import SparkSession
from pyspark.sql.functions import col, lit, when, count, sum as spark_sum
from pyspark.sql.types import StructType, StructField, StringType, IntegerType, BooleanType
import unittest
from datetime import datetime

class TestGeneratedDataValidation(unittest.TestCase):
    """
    Auto-generated data validation test suite
    Generated ${generatedTestCases.length} test cases
    Framework: PySpark Data Testing
    """
    
    @classmethod
    def setUpClass(cls):
        """Initialize Spark session once for all tests"""
        cls.spark = SparkSession.builder \\
            .appName("GeneratedTestCases") \\
            .master("local[*]") \\
            .config("spark.sql.shuffle.partitions", "2") \\
            .getOrCreate()
        
        cls.spark.sparkContext.setLogLevel("ERROR")
        
        # Create sample test data
        cls.test_data_schema = StructType([
            StructField("id", IntegerType(), False),
            StructField("value", StringType(), True),
            StructField("status", StringType(), True),
            StructField("valid", BooleanType(), True)
        ])
    
${generatedTestCases.slice(0, 5).map((testCase) => {
  const methodName = toMethodName(testCase.title);
  const testType = testCase.type;
  
  return `    def ${methodName}(self):
        """
        Test Case ID: TC-${testCase.id}
        Title: ${testCase.title}
        Type: ${testType}
        Priority: ${testCase.priority}
        Expected Result: ${testCase.expected}
        """
        
        # Create test DataFrame
        test_data = [
            (1, "valid_data_1", "active", True),
            (2, "valid_data_2", "active", True),
            (3, "invalid_data", "inactive", False),
            (4, "test_data_4", "active", True),
            (5, None, "error", False)
        ]
        
        df = self.spark.createDataFrame(test_data, self.test_data_schema)
        
        # Apply test logic based on test type
        if ("${testType}" == "Positive"):
            # Positive test - verify valid data processing
            result_df = df.filter(col("valid") == True)
            result_count = result_df.count()
            
            self.assertGreater(result_count, 0, "Should have valid records")
            print(f"✓ Positive test passed: Found {result_count} valid records")
            
        elif ("${testType}" == "Negative"):
            # Negative test - verify error handling
            error_df = df.filter(
                (col("valid") == False) | 
                (col("value").isNull())
            )
            error_count = error_df.count()
            
            self.assertGreater(error_count, 0, "Should identify error records")
            print(f"✓ Negative test passed: Found {error_count} error records")
            
        else:
            # Edge case test - verify boundary conditions
            edge_df = df.filter(
                col("status").isin(["error", "inactive"])
            )
            edge_count = edge_df.count()
            
            self.assertGreaterEqual(edge_count, 0, "Should handle edge cases")
            print(f"✓ Edge case test passed: Found {edge_count} edge case records")
        
        # Data quality checks
        total_count = df.count()
        null_count = df.filter(col("value").isNull()).count()
        
        print(f"   Total records: {total_count}")
        print(f"   Null values: {null_count}")
        print(f"   Data quality: {((total_count - null_count) / total_count * 100):.2f}%")
`;
}).join('\n')}
    
    @classmethod
    def tearDownClass(cls):
        """Clean up Spark session after all tests"""
        if cls.spark:
            cls.spark.stop()

if __name__ == "__main__":
    # Run tests with detailed output
    unittest.main(verbosity=2)`;
        break;
        
      case 'jmeter':
        const testName = requirement ? requirement.match(/Title: (.+)/)?.[1] || 'Test Suite' : 'Test Suite';
        script = `<?xml version="1.0" encoding="UTF-8"?>
<jmeterTestPlan version="1.2" properties="5.0" jmeter="5.5">
  <hashTree>
    <TestPlan guiclass="TestPlanGui" testclass="TestPlan" testname="${testName} - Performance Test" enabled="true">
      <stringProp name="TestPlan.comments">Auto-generated performance test suite with ${generatedTestCases.length} test scenarios</stringProp>
      <boolProp name="TestPlan.functional_mode">false</boolProp>
      <boolProp name="TestPlan.serialize_threadgroups">false</boolProp>
      <elementProp name="TestPlan.user_defined_variables" elementType="Arguments" guiclass="ArgumentsPanel" testclass="Arguments">
        <collectionProp name="Arguments.arguments">
          <elementProp name="BASE_URL" elementType="Argument">
            <stringProp name="Argument.name">BASE_URL</stringProp>
            <stringProp name="Argument.value">https://example.com</stringProp>
            <stringProp name="Argument.metadata">=</stringProp>
          </elementProp>
          <elementProp name="THREADS" elementType="Argument">
            <stringProp name="Argument.name">THREADS</stringProp>
            <stringProp name="Argument.value">50</stringProp>
            <stringProp name="Argument.metadata">=</stringProp>
          </elementProp>
          <elementProp name="RAMP_TIME" elementType="Argument">
            <stringProp name="Argument.name">RAMP_TIME</stringProp>
            <stringProp name="Argument.value">60</stringProp>
            <stringProp name="Argument.metadata">=</stringProp>
          </elementProp>
          <elementProp name="DURATION" elementType="Argument">
            <stringProp name="Argument.name">DURATION</stringProp>
            <stringProp name="Argument.value">300</stringProp>
            <stringProp name="Argument.metadata">=</stringProp>
          </elementProp>
        </collectionProp>
      </elementProp>
    </TestPlan>
    <hashTree>
      <ThreadGroup guiclass="ThreadGroupGui" testclass="ThreadGroup" testname="Performance Test Users" enabled="true">
        <stringProp name="ThreadGroup.on_sample_error">continue</stringProp>
        <elementProp name="ThreadGroup.main_controller" elementType="LoopController" guiclass="LoopControlPanel" testclass="LoopController">
          <boolProp name="LoopController.continue_forever">false</boolProp>
          <intProp name="LoopController.loops">-1</intProp>
        </elementProp>
        <stringProp name="ThreadGroup.num_threads">\${THREADS}</stringProp>
        <stringProp name="ThreadGroup.ramp_time">\${RAMP_TIME}</stringProp>
        <longProp name="ThreadGroup.duration">\${DURATION}</longProp>
        <stringProp name="ThreadGroup.delay">0</stringProp>
      </ThreadGroup>
      <hashTree>
        <CookieManager guiclass="CookiePanel" testclass="CookieManager" testname="HTTP Cookie Manager" enabled="true">
          <collectionProp name="CookieManager.cookies"/>
          <boolProp name="CookieManager.clearEachIteration">true</boolProp>
        </CookieManager>
        <hashTree/>
        
        <HeaderManager guiclass="HeaderPanel" testclass="HeaderManager" testname="HTTP Header Manager" enabled="true">
          <collectionProp name="HeaderManager.headers">
            <elementProp name="" elementType="Header">
              <stringProp name="Header.name">Content-Type</stringProp>
              <stringProp name="Header.value">application/json</stringProp>
            </elementProp>
            <elementProp name="" elementType="Header">
              <stringProp name="Header.name">Accept</stringProp>
              <stringProp name="Header.value">application/json</stringProp>
            </elementProp>
          </collectionProp>
        </HeaderManager>
        <hashTree/>
        
${generatedTestCases.slice(0, 5).map((testCase, index) => {
  const endpoint = testCase.title.toLowerCase().includes('login') ? '/api/login' :
                   testCase.title.toLowerCase().includes('search') ? '/api/search' :
                   testCase.title.toLowerCase().includes('booking') ? '/api/booking' :
                   '/api/test';
  
  const method = testCase.title.toLowerCase().includes('retrieve') || 
                 testCase.title.toLowerCase().includes('get') || 
                 testCase.title.toLowerCase().includes('view') ? 'GET' : 'POST';
  
  return `        <!-- Test Case: ${testCase.title} -->
        <HTTPSamplerProxy guiclass="HttpTestSampleGui" testclass="HTTPSamplerProxy" testname="TC-${testCase.id}: ${testCase.title.substring(0, 60)}" enabled="true">
          <boolProp name="HTTPSampler.postBodyRaw">true</boolProp>
          <elementProp name="HTTPsampler.Arguments" elementType="Arguments">
            <collectionProp name="Arguments.arguments">
              <elementProp name="" elementType="HTTPArgument">
                <boolProp name="HTTPArgument.always_encode">false</boolProp>
                <stringProp name="Argument.value">{"test_id": "TC-${testCase.id}", "test_type": "${testCase.type}", "priority": "${testCase.priority}"}</stringProp>
                <stringProp name="Argument.metadata">=</stringProp>
              </elementProp>
            </collectionProp>
          </elementProp>
          <stringProp name="HTTPSampler.domain">\${BASE_URL}</stringProp>
          <stringProp name="HTTPSampler.port"></stringProp>
          <stringProp name="HTTPSampler.protocol">https</stringProp>
          <stringProp name="HTTPSampler.path">${endpoint}</stringProp>
          <stringProp name="HTTPSampler.method">${method}</stringProp>
          <boolProp name="HTTPSampler.follow_redirects">true</boolProp>
          <boolProp name="HTTPSampler.auto_redirects">false</boolProp>
          <boolProp name="HTTPSampler.use_keepalive">true</boolProp>
          <stringProp name="HTTPSampler.connect_timeout">10000</stringProp>
          <stringProp name="HTTPSampler.response_timeout">30000</stringProp>
          <stringProp name="HTTPSampler.implementation">HttpClient4</stringProp>
        </HTTPSamplerProxy>
        <hashTree>
          <ResponseAssertion guiclass="AssertionGui" testclass="ResponseAssertion" testname="Assert HTTP Status Code" enabled="true">
            <collectionProp name="Asserion.test_strings">
              <stringProp name="49586">200</stringProp>
              <stringProp name="51512">201</stringProp>
            </collectionProp>
            <stringProp name="Assertion.custom_message">Expected HTTP 200 or 201</stringProp>
            <stringProp name="Assertion.test_field">Assertion.response_code</stringProp>
            <boolProp name="Assertion.assume_success">false</boolProp>
            <intProp name="Assertion.test_type">40</intProp>
          </ResponseAssertion>
          <hashTree/>
          
          <DurationAssertion guiclass="DurationAssertionGui" testclass="DurationAssertion" testname="Assert Response Time" enabled="true">
            <stringProp name="DurationAssertion.duration">3000</stringProp>
          </DurationAssertion>
          <hashTree/>
          
          <JSONPathAssertion guiclass="JSONPathAssertionGui" testclass="JSONPathAssertion" testname="Assert JSON Response" enabled="true">
            <stringProp name="JSON_PATH">$.test_id</stringProp>
            <stringProp name="EXPECTED_VALUE">TC-${testCase.id}</stringProp>
            <boolProp name="JSONVALIDATION">true</boolProp>
            <boolProp name="EXPECT_NULL">false</boolProp>
            <boolProp name="INVERT">false</boolProp>
          </JSONPathAssertion>
          <hashTree/>
          
          <ConstantTimer guiclass="ConstantTimerGui" testclass="ConstantTimer" testname="Think Time" enabled="true">
            <stringProp name="ConstantTimer.delay">1000</stringProp>
          </ConstantTimer>
          <hashTree/>
        </hashTree>
        
`;
}).join('')}        
        <!-- Listeners for Results -->
        <ResultCollector guiclass="ViewResultsFullVisualizer" testclass="ResultCollector" testname="View Results Tree" enabled="true">
          <boolProp name="ResultCollector.error_logging">false</boolProp>
          <objProp>
            <name>saveConfig</name>
            <value class="SampleSaveConfiguration">
              <time>true</time>
              <latency>true</latency>
              <timestamp>true</timestamp>
              <success>true</success>
              <label>true</label>
              <code>true</code>
              <message>true</message>
              <threadName>true</threadName>
              <dataType>true</dataType>
              <encoding>false</encoding>
              <assertions>true</assertions>
              <subresults>true</subresults>
              <responseData>false</responseData>
              <samplerData>false</samplerData>
              <xml>false</xml>
              <fieldNames>true</fieldNames>
              <responseHeaders>false</responseHeaders>
              <requestHeaders>false</requestHeaders>
              <responseDataOnError>false</responseDataOnError>
              <saveAssertionResultsFailureMessage>true</saveAssertionResultsFailureMessage>
              <assertionsResultsToSave>0</assertionsResultsToSave>
              <bytes>true</bytes>
              <sentBytes>true</sentBytes>
              <threadCounts>true</threadCounts>
              <idleTime>true</idleTime>
              <connectTime>true</connectTime>
            </value>
          </objProp>
          <stringProp name="filename">test_results.jtl</stringProp>
        </ResultCollector>
        <hashTree/>
        
        <ResultCollector guiclass="SummaryReport" testclass="ResultCollector" testname="Summary Report" enabled="true">
          <boolProp name="ResultCollector.error_logging">false</boolProp>
          <objProp>
            <name>saveConfig</name>
            <value class="SampleSaveConfiguration">
              <time>true</time>
              <latency>true</timestamp>
              <success>true</success>
              <label>true</label>
              <code>true</code>
              <message>true</message>
              <threadName>true</threadName>
              <dataType>true</dataType>
              <encoding>false</encoding>
              <assertions>true</assertions>
              <subresults>true</subresults>
              <responseData>false</responseData>
              <samplerData>false</samplerData>
              <xml>false</xml>
              <fieldNames>true</fieldNames>
              <responseHeaders>false</responseHeaders>
              <requestHeaders>false</requestHeaders>
              <responseDataOnError>false</responseDataOnError>
              <saveAssertionResultsFailureMessage>true</saveAssertionResultsFailureMessage>
              <assertionsResultsToSave>0</assertionsResultsToSave>
              <bytes>true</bytes>
              <sentBytes>true</sentBytes>
              <threadCounts>true</threadCounts>
              <idleTime>true</idleTime>
              <connectTime>true</connectTime>
            </value>
          </objProp>
          <stringProp name="filename"></stringProp>
        </ResultCollector>
        <hashTree/>
      </hashTree>
    </hashTree>
  </hashTree>
</jmeterTestPlan>`;
        break;
        
      default:
        script = '// Select a framework to generate test script';
    }
    
    setGeneratedScript(script);
    setFlashMessage('✅ Test script generated successfully!');
    
    setTimeout(() => {
      setFlashMessage('');
      setLoading(false);
    }, 1500);
  };

  // Function to copy script to clipboard
  const handleCopyScript = () => {
    navigator.clipboard.writeText(generatedScript);
    setFlashMessage('📋 Script copied to clipboard!');
    setTimeout(() => setFlashMessage(''), 2000);
  };

  // Function to execute tests
  const handleExecuteTests = async () => {
    if (generatedTestCases.length === 0) {
      alert('Please generate test cases first');
      return;
    }
    
    setIsExecuting(true);
    setExecutionStatus('Contacting Azure AI agent...');
    setFlashMessage('🤖 Connecting to Azure AI Testing Agent...');
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    setExecutionStatus('Preparing test environment...');
    setFlashMessage('⚙️ Setting up test environment...');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    setExecutionStatus('Executing tests...');
    setFlashMessage('🧪 Running tests...');
    
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Simulate test results
    const results = generatedTestCases.map((testCase, index) => ({
      id: testCase.id,
      title: testCase.title,
      status: index === 1 ? 'Failed' : 'Passed',
      duration: `${(Math.random() * 5 + 1).toFixed(2)}s`,
      timestamp: new Date().toLocaleTimeString()
    }));
    
    setExecutionResults(results);
    setExecutionStatus('Execution completed');
    setFlashMessage('✅ Test execution completed!');
    
    setTimeout(() => {
      setFlashMessage('');
      setIsExecuting(false);
      setExecutionStatus('');
    }, 2000);
  };

  useEffect(() => {
    // Create nodes
    const nodes = new DataSet();
    
    // Color scheme
    const colors = {
      program: { background: '#673AB7', border: '#512DA8' },
      project: { background: '#FF6F00', border: '#E65100' },
      release: { background: '#0288D1', border: '#01579B' },
      epic: { background: '#00897B', border: '#00695C' },
      story: { background: '#5E35B1', border: '#4527A0' },
      defect: { background: '#D32F2F', border: '#B71C1C' }
    };

    // Add all nodes
    Object.keys(entityData).forEach(id => {
      const entity = entityData[id];
      const numId = parseInt(id);
      const color = colors[entity.category];
      
      let shape = 'box';
      let size = 25;
      
      if (entity.type === 'program') {
        shape = 'box';
        size = 40;
      } else if (entity.type === 'project') {
        shape = 'box';
        size = 35;
      } else if (entity.type === 'release') {
        shape = 'ellipse';
        size = 30;
      } else if (entity.type === 'epic') {
        shape = 'diamond';
        size = 25;
      } else if (entity.type === 'story') {
        shape = 'dot';
        size = 20;
      } else if (entity.type === 'defect') {
        shape = 'star';
        size = 18;
      }

      nodes.add({
        id: numId,
        label: entity.name,
        title: entity.description,
        shape: shape,
        color: { 
          background: color.background, 
          border: color.border,
          highlight: { background: color.background, border: '#FFD700' }
        },
        font: { 
          size: entity.type === 'program' ? 16 : entity.type === 'project' ? 14 : 11, 
          color: 'white', 
          bold: true 
        },
        borderWidth: 3,
        margin: 12,
        size: size
      });
    });

    // Create edges with dependencies
    const edges = new DataSet([
      // Program to Projects
      { from: 1, to: 2, label: 'contains', arrows: 'to', color: { color: '#FF6F00' }, width: 3 },
      { from: 1, to: 3, label: 'contains', arrows: 'to', color: { color: '#FF6F00' }, width: 3 },
      { from: 1, to: 4, label: 'contains', arrows: 'to', color: { color: '#FF6F00' }, width: 3 },

      // Projects to Releases
      { from: 2, to: 201, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      { from: 2, to: 202, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      { from: 2, to: 203, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      
      { from: 3, to: 301, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      { from: 3, to: 302, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      { from: 3, to: 303, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      
      { from: 4, to: 401, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },
      { from: 4, to: 402, label: 'releases', arrows: 'to', color: { color: '#0288D1' }, width: 2.5 },

      // Release dependencies (cross-project)
      { from: 201, to: 301, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 2, dashes: true },
      { from: 202, to: 3001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 2, dashes: true },
      { from: 203, to: 401, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 2, dashes: true },
      { from: 302, to: 301, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 2, dashes: true },
      { from: 401, to: 302, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 2, dashes: true },

      // Releases to Epics
      { from: 201, to: 2001, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 201, to: 2003, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 202, to: 2002, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 202, to: 2004, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 203, to: 2005, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      
      { from: 301, to: 3001, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 301, to: 3002, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 302, to: 3003, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 303, to: 3004, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      
      { from: 401, to: 4001, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },
      { from: 402, to: 4002, label: 'includes', arrows: 'to', color: { color: '#00897B' }, width: 2 },

      // Epic dependencies
      { from: 2002, to: 2001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 1.5, dashes: true },
      { from: 2005, to: 2001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 1.5, dashes: true },
      { from: 3003, to: 3001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 1.5, dashes: true },
      { from: 3004, to: 3001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 1.5, dashes: true },
      { from: 4002, to: 4001, label: 'depends_on', arrows: 'to', color: { color: '#FFC107' }, width: 1.5, dashes: true },

      // Epics to Stories
      { from: 2001, to: 20001, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 2001, to: 20002, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 2001, to: 20003, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 2002, to: 20004, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 2002, to: 20005, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 3001, to: 30001, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 3001, to: 30002, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 3003, to: 30003, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },
      { from: 3003, to: 30004, label: 'contains', arrows: 'to', color: { color: '#5E35B1' }, width: 1.5 },

      // Defects linked to Stories/Epics
      { from: 50001, to: 20003, label: 'blocks', arrows: 'to', color: { color: '#D32F2F' }, width: 2, dashes: [5, 5] },
      { from: 50002, to: 20002, label: 'blocks', arrows: 'to', color: { color: '#D32F2F' }, width: 2, dashes: [5, 5] },
      { from: 50003, to: 2002, label: 'blocks', arrows: 'to', color: { color: '#D32F2F' }, width: 2, dashes: [5, 5] },
      { from: 50004, to: 3001, label: 'blocks', arrows: 'to', color: { color: '#D32F2F' }, width: 2, dashes: [5, 5] },
      { from: 50005, to: 3003, label: 'blocks', arrows: 'to', color: { color: '#D32F2F' }, width: 2, dashes: [5, 5] },
    ]);

    const container = networkRef.current;
    const data = { nodes, edges };
    const options = {
      physics: {
        enabled: true,
        stabilization: { iterations: 400, fit: true },
        barnesHut: {
          gravitationalConstant: -80000,
          centralGravity: 0.3,
          springLength: 250,
          springConstant: 0.04,
          damping: 0.09
        }
      },
      layout: {
        improvedLayout: true,
        hierarchical: false
      },
      interaction: { 
        navigationButtons: true, 
        keyboard: true, 
        hover: true, 
        tooltipDelay: 100,
        zoomView: true
      },
      nodes: { 
        font: { face: 'Segoe UI, sans-serif' },
        scaling: { min: 10, max: 30 }
      },
      edges: {
        smooth: {
          type: 'continuous',
          roundness: 0.5
        }
      }
    };

    networkInstance.current = new Network(container, data, options);

    networkInstance.current.on('click', (params) => {
      if (params.nodes.length > 0) {
        const nodeId = params.nodes[0];
        setSelectedNode(entityData[nodeId]);
        setSelectedNodeRelationships(getNodeRelationships(nodeId, edges, entityData));
      } else {
        setSelectedNode(null);
        setSelectedNodeRelationships(null);
      }
    });

    networkInstance.current.fit();

  // Defects RCA - Natural Language Query Function
  const handleDefectQuery = async () => {
    if (!defectQuery.trim()) {
      setFlashMessage('Please enter a query');
      setTimeout(() => setFlashMessage(''), 3000);
      return;
    }

    setIsAnalyzing(true);
    setDefectResults(null);
    
    try {
      // Simulate AI-powered natural language query
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockResults = {
        query: defectQuery,
        sql: generateMockSQL(defectQuery),
        data: generateMockDefectData(defectQuery),
        summary: generateAISummary(defectQuery),
        confidence: 'high',
        method: 'ai'
      };
      
      setDefectResults(mockResults);
      setFlashMessage('✅ Query executed successfully!');
      setTimeout(() => setFlashMessage(''), 3000);
    } catch (error) {
      setFlashMessage('❌ Error executing query');
      setTimeout(() => setFlashMessage(''), 3000);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Root Cause Analysis Function
  const handleRootCauseAnalysis = async () => {
    setIsAnalyzing(true);
    setRcaAnalysis(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockRCA = {
        patterns: [
          "67% of defects occur in Steps 101-103",
          "QAT5 environment shows 2x higher failure rate",
          "Peak defect creation on Mondays (23%) and Thursdays (19%)",
          "Bill Estimate component accounts for 45% of urgent defects"
        ],
        root_causes: [
          "Configuration mismatch in QAT5 environment",
          "Inadequate validation in Step 101 order processing logic",
          "Race condition in concurrent quote generation",
          "Memory leak in long-running batch processes"
        ],
        recommendations: [
          "Review and standardize QAT5 environment configuration",
          "Add comprehensive validation checks in Step 101",
          "Implement proper locking mechanism for concurrent operations",
          "Investigate and fix memory management in batch jobs",
          "Increase test coverage for Steps 101-103 by 40%"
        ],
        metrics: {
          total_defects: 1234,
          critical: 89,
          high: 234,
          medium: 456,
          low: 455,
          avg_resolution_time: "4.5 days",
          reopen_rate: "12%"
        }
      };
      
      setRcaAnalysis(mockRCA);
      setFlashMessage('✅ Root cause analysis complete!');
      setTimeout(() => setFlashMessage(''), 3000);
    } catch (error) {
      setFlashMessage('❌ Error performing analysis');
      setTimeout(() => setFlashMessage(''), 3000);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateMockSQL = (query) => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('urgent') || lowerQuery.includes('high priority')) {
      return "SELECT * FROM defects WHERE priority IN ('Urgent', 'High') ORDER BY created_date DESC LIMIT 100";
    } else if (lowerQuery.includes('count')) {
      return "SELECT COUNT(*) as count, priority, status FROM defects GROUP BY priority, status";
    } else {
      return "SELECT * FROM defects WHERE 1=1 ORDER BY created_date DESC LIMIT 100";
    }
  };

  const generateMockDefectData = (query) => {
    const components = ['Bill Estimate', 'NorthStar', 'Order Processing', 'Quote Engine', 'Customer Portal'];
    const priorities = ['Urgent', 'High', 'Medium', 'Low'];
    const statuses = ['Open', 'In Progress', 'Testing', 'Done', 'Blocked'];
    const assignees = ['John Smith', 'Sarah Chen', 'Mike Torres', 'Jennifer Park', 'Alex Kumar'];
    const environments = ['QAT5', 'QAT3', 'Dev', 'Production'];
    
    return Array.from({ length: 15 }, (_, i) => ({
      id: `DEF-${1000 + i}`,
      component: components[Math.floor(Math.random() * components.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      assignee: assignees[Math.floor(Math.random() * assignees.length)],
      environment: environments[Math.floor(Math.random() * environments.length)],
      created: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      description: `Defect in ${components[Math.floor(Math.random() * components.length)]} - Step ${100 + Math.floor(Math.random() * 10)} failure`
    }));
  };

  const generateAISummary = (query) => {
    return `Analysis of "${query}": Found 15 matching defects across multiple components. Primary issues cluster around QAT5 environment (40% of cases) with Bill Estimate component showing the highest defect density. Recommended immediate attention to Step 101-103 validation logic and QAT5 configuration review.`;
  };

  const fetchDefectStats = async () => {
    try {
      const mockStats = {
        total: 1234,
        by_priority: { 'Urgent': 89, 'High': 234, 'Medium': 456, 'Low': 455 },
        by_status: { 'Open': 234, 'In Progress': 456, 'Testing': 123, 'Done': 389, 'Blocked': 32 },
        by_component: { 'Bill Estimate': 445, 'NorthStar': 289, 'Order Processing': 234, 'Quote Engine': 156, 'Customer Portal': 110 },
        trends: { this_week: 45, last_week: 52, this_month: 189, avg_resolution_days: 4.5 }
      };
      setDefectStats(mockStats);
    } catch (error) {
      console.error('Error fetching defect stats:', error);
    }
  };


    return () => {
      if (networkInstance.current) {
        networkInstance.current.destroy();
      }
    };
  }, []);

  const fitNetwork = () => {
    if (networkInstance.current) {
      networkInstance.current.fit({ animation: true });
    }
  };

  const resetNetwork = () => {
    if (networkInstance.current) {
      networkInstance.current.setOptions({ physics: { enabled: true } });
      networkInstance.current.fit({ animation: true });
    }
  };

  const togglePhysics = () => {
    const newState = !physicsEnabled;
    setPhysicsEnabled(newState);
    if (networkInstance.current) {
      networkInstance.current.setOptions({ physics: { enabled: newState } });
    }
  };

  return (
    <div className="container">
      {flashMessage && (
        <div className="flash-message">
          {flashMessage}
        </div>
      )}
      
      <div className="header">
        <h1>✈️ Airline Digital Transformation Program Ontology</h1>
        <p>Interactive Knowledge Graph - Program → Projects → Releases → Epics → Stories → Defects</p>
      </div>

      <div className="tabs">
        <button className={activeTab === 'ontology' ? 'active' : ''} onClick={() => setActiveTab('ontology')}>Ontology</button>
        <button className={activeTab === 'requirements' ? 'active' : ''} onClick={() => setActiveTab('requirements')}>Requirements Management</button>
        <button className={activeTab === 'generate' ? 'active' : ''} onClick={() => setActiveTab('generate')}>Test Case Generation</button>
        <button className={activeTab === 'smarttest' ? 'active' : ''} onClick={() => setActiveTab('smarttest')}>Test Script Generation</button>
        <button className={activeTab === 'execution' ? 'active' : ''} onClick={() => setActiveTab('execution')}>Test Execution</button>
        <button className={activeTab === 'defects-rca' ? 'active' : ''} onClick={() => setActiveTab('defects-rca')}>Defects RCA</button>
      </div>

      {activeTab === 'ontology' && (
        <>
          <div className="stats">
            <div className="stat-box">
              <div className="number">1</div>
              <div className="label">Program</div>
            </div>
            <div className="stat-box">
              <div className="number">3</div>
              <div className="label">Projects</div>
            </div>
            <div className="stat-box">
              <div className="number">8</div>
              <div className="label">Releases</div>
            </div>
            <div className="stat-box">
              <div className="number">11</div>
              <div className="label">Epics</div>
            </div>
            <div className="stat-box">
              <div className="number">18+</div>
              <div className="label">Stories & Bugs</div>
            </div>
          </div>

          <div className="content">
            <div className="sidebar">
              <h3>📋 Legend</h3>
              
              <div className="legend-item program">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#673AB7', borderRadius:'2px', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>Program</strong>
                <small>Enterprise initiative</small>
              </div>

              <div className="legend-item project">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#FF6F00', borderRadius:'2px', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>Project</strong>
                <small>Major deliverable</small>
              </div>

              <div className="legend-item release">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#0288D1', borderRadius:'50%', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>Release</strong>
                <small>Version milestone</small>
              </div>

              <div className="legend-item epic">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#00897B', transform:'rotate(45deg)', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>Epic</strong>
                <small>Large feature set</small>
              </div>

              <div className="legend-item story">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#5E35B1', borderRadius:'50%', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>User Story</strong>
                <small>Development task</small>
              </div>

              <div className="legend-item defect">
                <span style={{display:'inline-block', width:'12px', height:'12px', background:'#D32F2F', clipPath:'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', marginRight:'8px', verticalAlign:'middle'}}></span>
                <strong>Defect</strong>
                <small>Bug or issue</small>
              </div>

              <h3 style={{marginTop: '20px'}}>🏢 Projects</h3>

              <div className="legend-item project" onClick={() => networkInstance.current?.focus(2, { scale: 1.5, animation: true })}>
                <strong>Customer Experience</strong>
                <small>Mobile, biometrics, baggage</small>
              </div>

              <div className="legend-item project" onClick={() => networkInstance.current?.focus(3, { scale: 1.5, animation: true })}>
                <strong>Operations Modernization</strong>
                <small>Fleet, crew, maintenance</small>
              </div>

              <div className="legend-item project" onClick={() => networkInstance.current?.focus(4, { scale: 1.5, animation: true })}>
                <strong>Revenue Management</strong>
                <small>Pricing, ancillary revenue</small>
              </div>

              <h3 style={{marginTop: '20px'}}>🔗 Relationships</h3>

              <div className="legend-item" style={{borderLeft: '4px solid #FF6F00'}}>
                <strong>Contains</strong>
                <small>Hierarchical ownership</small>
              </div>

              <div className="legend-item" style={{borderLeft: '4px solid #FFC107'}}>
                <strong>Depends On</strong>
                <small>Cross-dependencies</small>
              </div>

              <div className="legend-item" style={{borderLeft: '4px solid #D32F2F'}}>
                <strong>Blocks</strong>
                <small>Defect impact</small>
              </div>
            </div>

            <div className="network-container">
              <div ref={networkRef} id="network"></div>
              <div className="controls">
                <button onClick={fitNetwork}>🔍 Fit</button>
                <button onClick={resetNetwork}>↺ Reset</button>
                <button onClick={togglePhysics}>⚙️ Physics</button>
              </div>
            </div>
          </div>

          <div className="info-panel">
            {selectedNode ? (
              <>
                <h4>📍 {selectedNode.name}</h4>
                <div className="detail">
                  <strong>Type:</strong> <span>{selectedNode.type.toUpperCase()}</span>
                </div>
                <div className="detail">
                  <strong>Description:</strong> <span>{selectedNode.description}</span>
                </div>
                {selectedNode.budget && (
                  <div className="detail">
                    <strong>Budget:</strong> <span>{selectedNode.budget}</span>
                  </div>
                )}
                {selectedNode.duration && (
                  <div className="detail">
                    <strong>Duration:</strong> <span>{selectedNode.duration}</span>
                  </div>
                )}
                {selectedNode.status && (
                  <div className="detail">
                    <strong>Status:</strong> <span>{selectedNode.status}</span>
                  </div>
                )}
                {selectedNode.lead && (
                  <div className="detail">
                    <strong>Lead:</strong> <span>{selectedNode.lead}</span>
                  </div>
                )}
                {selectedNode.stakeholder && (
                  <div className="detail">
                    <strong>Stakeholder:</strong> <span>{selectedNode.stakeholder}</span>
                  </div>
                )}
                {selectedNode.version && (
                  <div className="detail">
                    <strong>Version:</strong> <span>{selectedNode.version}</span>
                  </div>
                )}
                {selectedNode.date && (
                  <div className="detail">
                    <strong>Target Date:</strong> <span>{selectedNode.date}</span>
                  </div>
                )}
                {selectedNode.points && (
                  <div className="detail">
                    <strong>Story Points:</strong> <span>{selectedNode.points}</span>
                  </div>
                )}
                {selectedNode.priority && (
                  <div className="detail">
                    <strong>Priority:</strong> <span>{selectedNode.priority}</span>
                  </div>
                )}
                {selectedNode.assignee && (
                  <div className="detail">
                    <strong>Assigned To:</strong> <span>{selectedNode.assignee}</span>
                  </div>
                )}
                {selectedNode.severity && (
                  <div className="detail">
                    <strong>Severity:</strong> <span style={{color: selectedNode.severity === 'Critical' ? '#D32F2F' : '#FF6F00'}}>{selectedNode.severity}</span>
                  </div>
                )}
                {selectedNodeRelationships && (
                  <div className="relationships">
                    <h5>Relationships:</h5>
                    {Object.keys(selectedNodeRelationships).map(key => (
                      selectedNodeRelationships[key].length > 0 && (
                        <div key={key} className="relationship-group">
                          <strong>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:</strong>
                          <ul>
                            {selectedNodeRelationships[key].map(rel => (
                              <li key={rel.id}>{rel.name} ({rel.type})</li>
                            ))}
                          </ul>
                        </div>
                      )
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="no-selection">
                <p>💡 Click any node to see detailed information</p>
                <p style={{fontSize: '0.85em', marginTop: '8px'}}>
                  Explore dependencies between projects, releases, epics, and user stories
                </p>
              </div>
            )}
          </div>
        </>
      )}

      {activeTab === 'requirements' && (
        <div className="tab-content">
          <h2>Requirements Management</h2>
          <div className="form-group">
            <label htmlFor="jiraId">JIRA ID:</label>
            <input 
              type="text" 
              id="jiraId" 
              value={jiraId} 
              onChange={(e) => setJiraId(e.target.value)} 
              placeholder="Enter JIRA ID"
              disabled={loading}
            />
          </div>
          <button onClick={handleRequirementsManagement} disabled={loading}>
            {loading ? 'Processing...' : 'Retrieve and Format Requirement'}
          </button>
          {requirement && (
            <div className="requirement">
              <h3>Requirement:</h3>
              <pre>{requirement}</pre>
            </div>
          )}
          {gherkinFormat && (
            <div className="gherkin">
              <h3>Gherkin Format:</h3>
              <pre>{gherkinFormat}</pre>
              <button onClick={handleUpdateJira} disabled={loading}>
                {loading ? 'Updating...' : 'Update JIRA'}
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'generate' && (
        <div className="tab-content">
          <h2>Test Case Generation</h2>
          <button onClick={handleGenerateTestCases} disabled={loading}>
            {loading ? 'Processing...' : 'Generate Test Cases'}
          </button>
          {generatedTestCases.length > 0 && (
            <div className="test-cases">
              <h3>Generated Test Cases:</h3>
              <ul>
                {generatedTestCases.map(testCase => (
                  <li key={testCase.id}>
                    <strong>{testCase.title}</strong>
                    <p><strong>Steps:</strong> {testCase.steps}</p>
                    <p><strong>Expected Result:</strong> {testCase.expected}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {activeTab === 'smarttest' && (
        <div className="tab-content">
          <h2>Test Script Generation</h2>
          <p style={{marginBottom: '20px', color: '#666'}}>
            Generate automated test scripts from your test cases in various frameworks
          </p>
          <div className="framework-selection">
            <label htmlFor="framework">Select Testing Framework:</label>
            <select 
              id="framework" 
              value={selectedFramework} 
              onChange={(e) => setSelectedFramework(e.target.value)}
              disabled={loading}
            >
              <option value="selenium">Selenium (Python)</option>
              <option value="playwright">Playwright (JavaScript)</option>
              <option value="pyspark">PySpark (Data Testing)</option>
              <option value="jmeter">JMeter (Load Testing)</option>
            </select>
          </div>
          <button onClick={handleGenerateTestScript} disabled={loading}>
            {loading ? 'Generating...' : 'Generate Test Script'}
          </button>
          {generatedScript && (
            <div className="test-script">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <h3>Generated {selectedFramework.charAt(0).toUpperCase() + selectedFramework.slice(1)} Test Script:</h3>
                <button onClick={handleCopyScript} className="copy-button">📋 Copy to Clipboard</button>
              </div>
              <pre>{generatedScript}</pre>
            </div>
          )}
        </div>
      )}

      {activeTab === 'execution' && (
        <div className="tab-content">
          <h2>Test Execution</h2>
          <p style={{marginBottom: '20px', color: '#666'}}>
            Select environment where you want the tests to be executed
          </p>
          
          <div className="execution-form">
            <div className="form-group">
              <label htmlFor="environment">Select environment:</label>
              <select 
                id="environment" 
                value={selectedEnvironment} 
                onChange={(e) => setSelectedEnvironment(e.target.value)}
                disabled={isExecuting}
              >
                <option value="Development">Development</option>
                <option value="QA">QA</option>
                <option value="Staging">Staging</option>
                <option value="Production">Production</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="testType">Test type:</label>
              <select 
                id="testType" 
                value={selectedTestType} 
                onChange={(e) => setSelectedTestType(e.target.value)}
                disabled={isExecuting}
              >
                <option value="Full regression">Full regression</option>
                <option value="Smoke test">Smoke test</option>
                <option value="Integration test">Integration test</option>
                <option value="API test">API test</option>
                <option value="UI test">UI test</option>
              </select>
            </div>

            <div className="execution-info">
              <p><strong>Environment selected:</strong> {selectedEnvironment}</p>
              <p><strong>Test type selected:</strong> {selectedTestType}</p>
            </div>

            <button 
              onClick={handleExecuteTests} 
              disabled={isExecuting}
              className="execute-button"
            >
              {isExecuting ? 'Executing...' : 'Execute'}
            </button>

            {executionStatus && (
              <div className="execution-status">
                <p>{executionStatus}</p>
              </div>
            )}
          </div>

          {executionResults.length > 0 && (
            <div className="execution-results">
              <h3>Execution Results:</h3>
              <table>
                <thead>
                  <tr>
                    <th>Test Case</th>
                    <th>Status</th>
                    <th>Duration</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {executionResults.map(result => (
                    <tr key={result.id} className={result.status.toLowerCase()}>
                      <td>{result.title}</td>
                      <td>
                        <span className={`status-badge ${result.status.toLowerCase()}`}>
                          {result.status}
                        </span>
                      </td>
                      <td>{result.duration}</td>
                      <td>{result.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="execution-summary">
                <p>
                  <strong>Total:</strong> {executionResults.length} | 
                  <strong> Passed:</strong> {executionResults.filter(r => r.status === 'Passed').length} | 
                  <strong> Failed:</strong> {executionResults.filter(r => r.status === 'Failed').length}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'defects-rca' && (
        <div className="content-section">
          <h2>🤖 AI-Powered Defects Root Cause Analysis</h2>
          
          {/* Defect Statistics Dashboard */}
          {defectStats && (
            <div className="stats-dashboard">
              <div className="stat-card">
                <h3>Total Defects</h3>
                <div className="stat-number">{defectStats.total}</div>
              </div>
              <div className="stat-card urgent">
                <h3>Urgent</h3>
                <div className="stat-number">{defectStats.by_priority.Urgent}</div>
              </div>
              <div className="stat-card high">
                <h3>High Priority</h3>
                <div className="stat-number">{defectStats.by_priority.High}</div>
              </div>
              <div className="stat-card">
                <h3>This Week</h3>
                <div className="stat-number">{defectStats.trends.this_week}</div>
              </div>
              <div className="stat-card">
                <h3>Avg Resolution</h3>
                <div className="stat-number">{defectStats.trends.avg_resolution_days} days</div>
              </div>
            </div>
          )}

          {/* Natural Language Query Section */}
          <div className="query-section">
            <h3>🔍 Ask Questions in Plain English</h3>
            <p className="hint">Examples: "Show urgent defects in Bill Estimate", "How many defects in QAT5?", "Find defects from last week"</p>
            
            <div className="query-input-group">
              <textarea
                value={defectQuery}
                onChange={(e) => setDefectQuery(e.target.value)}
                placeholder="Type your question here... (e.g., 'Show all urgent defects assigned to John from last month')"
                rows="3"
              />
              <button 
                onClick={handleDefectQuery}
                disabled={isAnalyzing}
                className="primary-button"
              >
                {isAnalyzing ? '🔄 Analyzing...' : '🚀 Execute Query'}
              </button>
            </div>

            {/* Query Results */}
            {defectResults && (
              <div className="results-panel">
                <div className="results-header">
                  <h4>📊 Query Results</h4>
                  <span className="confidence-badge">Confidence: {defectResults.confidence}</span>
                </div>

                {/* AI Summary */}
                <div className="ai-summary">
                  <h5>🤖 AI Insight:</h5>
                  <p>{defectResults.summary}</p>
                </div>

                {/* Generated SQL */}
                <div className="sql-display">
                  <h5>📝 Generated SQL:</h5>
                  <pre><code>{defectResults.sql}</code></pre>
                </div>

                {/* Results Table */}
                <div className="results-table">
                  <h5>Results ({defectResults.data.length} defects found):</h5>
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Component</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assignee</th>
                        <th>Environment</th>
                        <th>Created</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {defectResults.data.map((defect, idx) => (
                        <tr key={idx} className={`priority-${defect.priority.toLowerCase()}`}>
                          <td><strong>{defect.id}</strong></td>
                          <td>{defect.component}</td>
                          <td><span className={`badge ${defect.priority.toLowerCase()}`}>{defect.priority}</span></td>
                          <td><span className="badge status">{defect.status}</span></td>
                          <td>{defect.assignee}</td>
                          <td>{defect.environment}</td>
                          <td>{defect.created}</td>
                          <td>{defect.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Root Cause Analysis Section */}
          <div className="rca-section">
            <h3>🔬 Root Cause Analysis</h3>
            <p className="hint">AI will analyze patterns, identify root causes, and provide actionable recommendations</p>
            
            <button 
              onClick={handleRootCauseAnalysis}
              disabled={isAnalyzing}
              className="secondary-button"
            >
              {isAnalyzing ? '�� Analyzing...' : '🧠 Perform Root Cause Analysis'}
            </button>

            {rcaAnalysis && (
              <div className="rca-results">
                {/* Metrics Overview */}
                <div className="metrics-grid">
                  <div className="metric-box">
                    <div className="metric-label">Total Defects</div>
                    <div className="metric-value">{rcaAnalysis.metrics.total_defects}</div>
                  </div>
                  <div className="metric-box critical">
                    <div className="metric-label">Critical</div>
                    <div className="metric-value">{rcaAnalysis.metrics.critical}</div>
                  </div>
                  <div className="metric-box high">
                    <div className="metric-label">High Priority</div>
                    <div className="metric-value">{rcaAnalysis.metrics.high}</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Avg Resolution</div>
                    <div className="metric-value">{rcaAnalysis.metrics.avg_resolution_time}</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Reopen Rate</div>
                    <div className="metric-value">{rcaAnalysis.metrics.reopen_rate}</div>
                  </div>
                </div>

                {/* Patterns Detected */}
                <div className="rca-panel">
                  <h4>📈 Patterns Detected</h4>
                  <ul className="insights-list">
                    {rcaAnalysis.patterns.map((pattern, idx) => (
                      <li key={idx}>{pattern}</li>
                    ))}
                  </ul>
                </div>

                {/* Root Causes */}
                <div className="rca-panel">
                  <h4>🎯 Identified Root Causes</h4>
                  <ul className="root-causes-list">
                    {rcaAnalysis.root_causes.map((cause, idx) => (
                      <li key={idx}>{cause}</li>
                    ))}
                  </ul>
                </div>

                {/* Recommendations */}
                <div className="rca-panel recommendations">
                  <h4>💡 Actionable Recommendations</h4>
                  <ol className="recommendations-list">
                    {rcaAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>

          {/* Component Distribution */}
          {defectStats && (
            <div className="component-distribution">
              <h3>📊 Defects by Component</h3>
              <div className="component-bars">
                {Object.entries(defectStats.by_component).map(([component, count]) => (
                  <div key={component} className="component-bar">
                    <div className="component-name">{component}</div>
                    <div className="bar-container">
                      <div 
                        className="bar-fill" 
                        style={{width: `${(count / defectStats.total) * 100}%`}}
                      >
                        <span className="bar-label">{count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}


      {activeTab === 'defects-rca' && (
        <div className="content-section">
          <h2>🤖 AI-Powered Defects Root Cause Analysis</h2>
          
          {defectStats && (
            <div className="stats-dashboard">
              <div className="stat-card">
                <h3>Total Defects</h3>
                <div className="stat-number">{defectStats.total}</div>
              </div>
              <div className="stat-card urgent">
                <h3>Urgent</h3>
                <div className="stat-number">{defectStats.by_priority.Urgent}</div>
              </div>
              <div className="stat-card high">
                <h3>High Priority</h3>
                <div className="stat-number">{defectStats.by_priority.High}</div>
              </div>
              <div className="stat-card">
                <h3>This Week</h3>
                <div className="stat-number">{defectStats.trends.this_week}</div>
              </div>
              <div className="stat-card">
                <h3>Avg Resolution</h3>
                <div className="stat-number">{defectStats.trends.avg_resolution_days} days</div>
              </div>
            </div>
          )}

          <div className="query-section">
            <h3>🔍 Ask Questions in Plain English</h3>
            <p className="hint">Examples: "Show urgent defects in Bill Estimate", "How many defects in QAT5?", "Find defects from last week"</p>
            
            <div className="query-input-group">
              <textarea
                value={defectQuery}
                onChange={(e) => setDefectQuery(e.target.value)}
                placeholder="Type your question here... (e.g., 'Show all urgent defects assigned to John from last month')"
                rows="3"
              />
              <button 
                onClick={handleDefectQuery}
                disabled={isAnalyzing}
                className="primary-button"
              >
                {isAnalyzing ? '🔄 Analyzing...' : '🚀 Execute Query'}
              </button>
            </div>

            {defectResults && (
              <div className="results-panel">
                <div className="results-header">
                  <h4>📊 Query Results</h4>
                  <span className="confidence-badge">Confidence: {defectResults.confidence}</span>
                </div>

                <div className="ai-summary">
                  <h5>🤖 AI Insight:</h5>
                  <p>{defectResults.summary}</p>
                </div>

                <div className="sql-display">
                  <h5>📝 Generated SQL:</h5>
                  <pre><code>{defectResults.sql}</code></pre>
                </div>

                <div className="results-table">
                  <h5>Results ({defectResults.data.length} defects found):</h5>
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Component</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Assignee</th>
                        <th>Environment</th>
                        <th>Created</th>
                      </tr>
                    </thead>
                    <tbody>
                      {defectResults.data.map((defect, idx) => (
                        <tr key={idx}>
                          <td><strong>{defect.id}</strong></td>
                          <td>{defect.component}</td>
                          <td><span className={`badge ${defect.priority.toLowerCase()}`}>{defect.priority}</span></td>
                          <td>{defect.status}</td>
                          <td>{defect.assignee}</td>
                          <td>{defect.environment}</td>
                          <td>{defect.created}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="rca-section">
            <h3>🔬 Root Cause Analysis</h3>
            <p className="hint">AI will analyze patterns, identify root causes, and provide actionable recommendations</p>
            
            <button 
              onClick={handleRootCauseAnalysis}
              disabled={isAnalyzing}
              className="secondary-button"
            >
              {isAnalyzing ? '🔄 Analyzing...' : '🧠 Perform Root Cause Analysis'}
            </button>

            {rcaAnalysis && (
              <div className="rca-results">
                <div className="metrics-grid">
                  <div className="metric-box">
                    <div className="metric-label">Total Defects</div>
                    <div className="metric-value">{rcaAnalysis.metrics.total_defects}</div>
                  </div>
                  <div className="metric-box critical">
                    <div className="metric-label">Critical</div>
                    <div className="metric-value">{rcaAnalysis.metrics.critical}</div>
                  </div>
                  <div className="metric-box high">
                    <div className="metric-label">High Priority</div>
                    <div className="metric-value">{rcaAnalysis.metrics.high}</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Avg Resolution</div>
                    <div className="metric-value">{rcaAnalysis.metrics.avg_resolution_time}</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Reopen Rate</div>
                    <div className="metric-value">{rcaAnalysis.metrics.reopen_rate}</div>
                  </div>
                </div>

                <div className="rca-panel">
                  <h4>📈 Patterns Detected</h4>
                  <ul className="insights-list">
                    {rcaAnalysis.patterns.map((pattern, idx) => (
                      <li key={idx}>{pattern}</li>
                    ))}
                  </ul>
                </div>

                <div className="rca-panel">
                  <h4>🎯 Identified Root Causes</h4>
                  <ul className="root-causes-list">
                    {rcaAnalysis.root_causes.map((cause, idx) => (
                      <li key={idx}>{cause}</li>
                    ))}
                  </ul>
                </div>

                <div className="rca-panel recommendations">
                  <h4>💡 Actionable Recommendations</h4>
                  <ol className="recommendations-list">
                    {rcaAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}
          </div>

          {defectStats && (
            <div className="component-distribution">
              <h3>📊 Defects by Component</h3>
              <div className="component-bars">
                {Object.entries(defectStats.by_component).map(([component, count]) => (
                  <div key={component} className="component-bar">
                    <div className="component-name">{component}</div>
                    <div className="bar-container">
                      <div 
                        className="bar-fill" 
                        style={{width: `${(count / defectStats.total) * 100}%`}}
                      >
                        <span className="bar-label">{count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}


      <footer>
        <p><strong>Airline Digital Transformation Ontology v1.0</strong> | Enterprise Program Management | March 2026</p>
      </footer>
    </div>
  );
}

export default App;
