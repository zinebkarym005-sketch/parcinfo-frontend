import { useState } from 'react';
import Layout from '../components/layout/Layout';
import CategoriesTab from '../components/referentiels/CategoriesTab';
import FournisseursTab from '../components/referentiels/FournisseursTab';
import ServicesTab from '../components/referentiels/ServicesTab';
import SallesTab from '../components/referentiels/SallesTab';
import './Referentiels.css';

const TABS = [
  { id: 'categories', label: 'Catégories' },
  { id: 'fournisseurs', label: 'Fournisseurs' },
  { id: 'services', label: 'Services' },
  { id: 'salles', label: 'Salles' },
];

export default function Referentiels() {
  const [activeTab, setActiveTab] = useState('categories');

  return (
    <Layout title="Référentiels">
      <div className="ref-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={'ref-tab' + (activeTab === tab.id ? ' active' : '')}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'categories' && <CategoriesTab />}
      {activeTab === 'fournisseurs' && <FournisseursTab />}
      {activeTab === 'services' && <ServicesTab />}
      {activeTab === 'salles' && <SallesTab />}
    </Layout>
  );
}