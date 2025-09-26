import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Users,
  BookOpen,
  TrendingUp,
  Eye
} from 'lucide-react';
import { Card } from '../ui/Card';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const kpiData = [
  { icon: FileText, label: 'Total Submissions', value: '1,247', change: '+12%', color: 'blue' },
  { icon: CheckCircle, label: 'Accepted', value: '423', change: '+8%', color: 'green' },
  { icon: XCircle, label: 'Rejected', value: '287', change: '-3%', color: 'red' },
  { icon: Clock, label: 'Under Review', value: '537', change: '+15%', color: 'yellow' },
];

const submissionData = [
  { month: 'Jan', submissions: 65, reviews: 45 },
  { month: 'Feb', submissions: 78, reviews: 52 },
  { month: 'Mar', submissions: 90, reviews: 68 },
  { month: 'Apr', submissions: 85, reviews: 71 },
  { month: 'May', submissions: 95, reviews: 82 },
  { month: 'Jun', submissions: 108, reviews: 94 },
];

const statusData = [
  { name: 'Under Review', value: 537, color: '#F59E0B' },
  { name: 'Accepted', value: 423, color: '#10B981' },
  { name: 'Rejected', value: 287, color: '#EF4444' },
];

const recentActivity = [
  { id: 1, action: 'New submission received', author: 'Dr. Sarah Johnson', time: '2 minutes ago' },
  { id: 2, action: 'Review completed', reviewer: 'Prof. Michael Chen', time: '15 minutes ago' },
  { id: 3, action: 'Paper accepted', journal: 'Nature Communications', time: '1 hour ago' },
  { id: 4, action: 'Reviewer assigned', submission: 'Quantum Computing Methods', time: '2 hours ago' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Overview of your research journal activities</p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {kpiData.map((kpi, index) => (
          <Card key={index} hover className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className={`w-12 h-12 rounded-lg bg-${kpi.color}-100 dark:bg-${kpi.color}-900 flex items-center justify-center mb-3`}>
                  <kpi.icon className={`w-6 h-6 text-${kpi.color}-600 dark:text-${kpi.color}-400`} />
                </div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{kpi.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{kpi.value}</p>
              </div>
              <div className={`text-sm font-medium ${
                kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
              }`}>
                {kpi.change}
              </div>
            </div>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submission Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Submission Trends</h3>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={submissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="submissions" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  name="Submissions"
                />
                <Line 
                  type="monotone" 
                  dataKey="reviews" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Reviews"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Status Distribution</h3>
              <Eye className="w-5 h-5 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-4 mt-4">
              {statusData.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.value}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{item.name}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.action}
                  </p>
                  {activity.author && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">by {activity.author}</p>
                  )}
                  {activity.reviewer && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">by {activity.reviewer}</p>
                  )}
                  {activity.journal && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">in {activity.journal}</p>
                  )}
                  {activity.submission && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">{activity.submission}</p>
                  )}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  );
};