import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Plus, Search, Filter, MoreVertical, Users, FileText, TrendingUp, Star } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const journals = [
  {
    id: 1,
    title: 'Nature Communications',
    description: 'An open access journal that publishes high-quality research from all areas of the natural sciences.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
    editor: 'Dr. Elena Rodriguez',
    submissions: 245,
    accepted: 89,
    rejected: 67,
    pending: 89,
    impact_factor: 17.694,
    category: 'Life Sciences',
    status: 'active'
  },
  {
    id: 2,
    title: 'Journal of Machine Learning',
    description: 'Publishing cutting-edge research in artificial intelligence and machine learning methodologies.',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop',
    editor: 'Prof. Michael Chen',
    submissions: 189,
    accepted: 76,
    rejected: 45,
    pending: 68,
    impact_factor: 12.387,
    category: 'Computer Science',
    status: 'active'
  },
  {
    id: 3,
    title: 'Environmental Research Letters',
    description: 'Rapid communication of important new research results across the environmental sciences.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop',
    editor: 'Dr. Sarah Kim',
    submissions: 156,
    accepted: 62,
    rejected: 34,
    pending: 60,
    impact_factor: 9.263,
    category: 'Environmental Science',
    status: 'active'
  },
  {
    id: 4,
    title: 'Quantum Physics Review',
    description: 'Leading journal for theoretical and experimental advances in quantum mechanics.',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=200&fit=crop',
    editor: 'Prof. James Thompson',
    submissions: 98,
    accepted: 45,
    rejected: 21,
    pending: 32,
    impact_factor: 15.421,
    category: 'Physics',
    status: 'active'
  }
];

export const Journals: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Life Sciences', 'Computer Science', 'Environmental Science', 'Physics'];
  
  const filteredJournals = journals.filter(journal => {
    const matchesSearch = journal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         journal.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || journal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Journals</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage and browse research journals</p>
        </div>
        <Button
          variant="primary"
          icon={<Plus size={20} />}
        >
          Add Journal
        </Button>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search journals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search size={18} />}
          />
        </div>
        <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 dark:border-gray-600 text-gray-900 dark:text-gray-100"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          <Button variant="ghost" icon={<Filter size={18} />}>
            Filter
          </Button>
        </div>
      </motion.div>

      {/* Journals Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {filteredJournals.map((journal, index) => (
          <motion.div
            key={journal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
          >
            <Card hover className="overflow-hidden">
              <div className="relative">
                <img
                  src={journal.image}
                  alt={journal.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Button variant="ghost" size="sm" className="bg-white/90 backdrop-blur-sm">
                    <MoreVertical size={16} />
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-gray-900">{journal.impact_factor}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1">
                      {journal.title}
                    </h3>
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 rounded-full">
                      {journal.category}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {journal.description}
                </p>

                <div className="flex items-center space-x-3 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <Users size={14} />
                    <span>{journal.editor}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-blue-600 dark:text-blue-400">
                      <FileText size={14} />
                      <span className="font-semibold text-sm">{journal.submissions}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Submissions</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-green-600 dark:text-green-400">
                      <TrendingUp size={14} />
                      <span className="font-semibold text-sm">{journal.accepted}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Accepted</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-yellow-600 dark:text-yellow-400">
                      <BookOpen size={14} />
                      <span className="font-semibold text-sm">{journal.pending}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Pending</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button variant="primary" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreVertical size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {filteredJournals.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No journals found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search criteria or add a new journal.
          </p>
        </motion.div>
      )}
    </div>
  );
};