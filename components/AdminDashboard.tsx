import React, { useState, useEffect, useRef } from 'react';
import { listCars, createCar, deleteCar } from '../api/cars';
import { listNotifications, markNotificationRead } from '../api/notifications';
import { listUsers } from '../api/users';
import { listConversations, getMessages, sendMessage } from '../api/chats';
import { me as apiMe } from '../api/auth';
import {
  LayoutDashboard, 
  Car, 
  Users, 
  ShieldCheck, 
  ShoppingBag, 
  MessageSquare, 
  Briefcase, 
  LogOut, 
  Menu,
  Search,
  Bell,
  Plus,
  MapPin,
  Filter,
  MoreVertical,
  ArrowLeft,
  Save,
  Image as ImageIcon,
  DollarSign,
  Hash,
  Calendar,
  ChevronDown,
  ChevronUp,
  Trash2,
  UserPlus,
  X,
  CheckCircle,
  Clock,
  Lock,
  Unlock,
  AlertCircle,
  Send,
  Phone,
  Check,
  User
} from 'lucide-react';

interface AdminDashboardProps {
  onLogout: () => void;
}

// Initial Mock Data for Cars
const INITIAL_CARS = [
  {
    id: 1,
    name: "Mercedes-Benz AMG GT",
    type: "Sport Coupe",
    garageNo: "A-12",
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&auto=format&fit=crop&q=80",
    status: "Available",
    price: "$145,000",
    quantity: 1
  },
  {
    id: 2,
    name: "Tesla Model S Plaid",
    type: "Electric Sedan",
    garageNo: "C-01",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop&q=80",
    status: "Reserved",
    price: "$105,000",
    quantity: 1
  },
  {
    id: 3,
    name: "Mercedes-Benz G 63 AMG",
    type: "Luxury SUV",
    garageNo: "B-05",
    image: "https://images.unsplash.com/photo-1609792816696-077c41d464b4?w=800&auto=format&fit=crop&q=80",
    status: "Sold",
    price: "$185,000",
    quantity: 0
  },
  {
    id: 4,
    name: "Tesla Model 3 Performance",
    type: "Electric Sedan",
    garageNo: "C-04",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=80",
    status: "Available",
    price: "$58,000",
    quantity: 5
  },
  {
    id: 5,
    name: "Mercedes-Benz S-Class",
    type: "Luxury Sedan",
    garageNo: "A-08",
    image: "https://images.unsplash.com/photo-1618516158519-531ae69ebc5d?w=800&auto=format&fit=crop&q=80",
    status: "Available",
    price: "$115,000",
    quantity: 2
  },
  {
    id: 6,
    name: "Tesla Model X",
    type: "Electric SUV",
    garageNo: "C-08",
    image: "https://images.unsplash.com/photo-1563694983011-6f4d90358083?w=800&auto=format&fit=crop&q=80",
    status: "Maintenance",
    price: "$110,000",
    quantity: 1
  }
];

// Mock Data for Clients/Sales
const CLIENT_SALES_DATA = [
  {
    id: 1,
    name: "Cameron Williamson",
    email: "cameron.w@example.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    totalCars: 2,
    totalSpent: "$255,000",
    history: [
      { car: "Mercedes-Benz AMG GT", date: "Oct 24, 2023", price: "$145,000" },
      { car: "Tesla Model X", date: "Sep 12, 2023", price: "$110,000" }
    ]
  },
  {
    id: 2,
    name: "Esther Howard",
    email: "esther.h@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    totalCars: 1,
    totalSpent: "$185,000",
    history: [
      { car: "Mercedes-Benz G 63 AMG", date: "Nov 02, 2023", price: "$185,000" }
    ]
  },
  {
    id: 3,
    name: "Jenny Wilson",
    email: "jenny.wilson@example.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    totalCars: 3,
    totalSpent: "$278,000",
    history: [
      { car: "Tesla Model 3", date: "Jan 15, 2024", price: "$58,000" },
      { car: "Tesla Model S Plaid", date: "Dec 10, 2023", price: "$105,000" },
      { car: "Mercedes-Benz S-Class", date: "Aug 05, 2023", price: "$115,000" }
    ]
  },
  {
    id: 4,
    name: "Robert Fox",
    email: "robert.fox@example.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    totalCars: 1,
    totalSpent: "$105,000",
    history: [
      { car: "Tesla Model S Plaid", date: "Feb 01, 2024", price: "$105,000" }
    ]
  }
];

// Mock Data for Users
const INITIAL_USERS = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@autosold.com",
    role: "Super Admin",
    lastLogin: "Just now",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 2,
    name: "Sarah Connor",
    email: "sarah@autosold.com",
    role: "Sales Manager",
    lastLogin: "2 hours ago",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 3,
    name: "James Bond",
    email: "007@autosold.com",
    role: "Agent",
    lastLogin: "5 days ago",
    status: "Inactive",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    id: 4,
    name: "Emily Blunt",
    email: "emily@autosold.com",
    role: "Support",
    lastLogin: "1 day ago",
    status: "Active",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

// Mock Data for Appointments
const APPOINTMENTS_DATA = [
    { id: 1, client: "Wade Warren", date: "Today", time: "14:00 PM", type: "Test Drive", vehicle: "Tesla Model S Plaid", status: "Confirmed", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop" },
    { id: 2, client: "Jane Cooper", date: "Today", time: "16:30 PM", type: "Consultation", vehicle: "Financing Options", status: "Pending", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop" },
    { id: 3, client: "Guy Hawkins", date: "Tomorrow", time: "10:00 AM", type: "Test Drive", vehicle: "Mercedes-Benz G 63", status: "Confirmed", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop" },
];

// Mock Data for Team Chat
const CHAT_MESSAGES_DATA = [
    { id: 1, sender: "Sarah Connor", message: "Has anyone checked the inventory for the new G-Wagon?", time: "09:41 AM", isMe: false, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop" },
    { id: 2, sender: "Me", message: "Yes, it arrived this morning. Garage B-05.", time: "09:42 AM", isMe: true, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop" },
    { id: 3, sender: "Sarah Connor", message: "Perfect. I have a client coming in at 2 PM to see it.", time: "09:45 AM", isMe: false, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop" },
    { id: 4, sender: "James Bond", message: "Just closed the deal on the Tesla Model X!", time: "11:20 AM", isMe: false, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop" },
];

// Constants for Permissions
const ROLES = ['Super Admin', 'Sales Manager', 'Agent', 'Support'];
const PERMISSION_CATEGORIES = [
  {
    category: "Inventory Management",
    items: [
      { id: 'inv_view', label: 'View Inventory' },
      { id: 'inv_add', label: 'Add New Vehicles' },
      { id: 'inv_edit', label: 'Edit Vehicle Details' },
      { id: 'inv_delete', label: 'Delete Vehicles' }
    ]
  },
  {
    category: "Sales & Clients",
    items: [
      { id: 'sales_view', label: 'View Sales History' },
      { id: 'sales_process', label: 'Process New Sale' },
      { id: 'client_mng', label: 'Manage Client Data' }
    ]
  },
  {
    category: "User Administration",
    items: [
      { id: 'user_view', label: 'View System Users' },
      { id: 'user_add', label: 'Add New User' },
      { id: 'user_delete', label: 'Delete User' },
      { id: 'user_edit', label: 'Edit User Roles' }
    ]
  },
  {
    category: "System Configuration",
    items: [
      { id: 'sys_perms', label: 'Manage Permissions' },
      { id: 'sys_settings', label: 'Global Settings' },
      { id: 'sys_logs', label: 'View Audit Logs' }
    ]
  }
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentView, setCurrentView] = useState('Home');
  const [cars, setCars] = useState(INITIAL_CARS);
  const [carsLoading, setCarsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState(INITIAL_USERS);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [expandedClientId, setExpandedClientId] = useState<number | null>(null);

  useEffect(() => {
  (async () => {
    try {
      const data = await listNotifications();
      setNotifications(data ?? []);
    } catch (e) {
      console.error(e);
    }
  })();
}, []);

  
  // Communication State
  const [commTab, setCommTab] = useState<'appointments' | 'chat'>('appointments');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState(CHAT_MESSAGES_DATA);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // User Modal State
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [newUserForm, setNewUserForm] = useState({ name: '', email: '', role: 'Agent' });

  // Permission State
  const [rolePermissions, setRolePermissions] = useState<Record<string, Record<string, boolean>>>(() => {
    const initialState: Record<string, Record<string, boolean>> = {};
    PERMISSION_CATEGORIES.forEach(cat => {
        cat.items.forEach(item => {
            initialState[item.id] = {
                'Super Admin': true,
                'Sales Manager': ['sys_perms', 'sys_settings', 'user_delete', 'sys_logs'].includes(item.id) ? false : true,
                'Agent': ['inv_view', 'sales_process', 'sales_view', 'client_mng'].includes(item.id),
                'Support': ['inv_view', 'sales_view', 'client_mng', 'sys_logs'].includes(item.id)
            };
        });
    });
    return initialState;
  });

  // Form State
  const [newCar, setNewCar] = useState({
    name: '',
    type: '',
    garageNo: '',
    price: '',
    quantity: 1,
    image: '',
    status: 'Available'
  });

  const menuItems = [
    { icon: LayoutDashboard, label: 'Home' },
    { icon: Car, label: 'Mng Cars' },
    { icon: ShoppingBag, label: 'Mng Sales' },
    { icon: Users, label: 'Mng Users' },
    { icon: ShieldCheck, label: 'Mng Permissions' },
    { icon: MessageSquare, label: 'Communication', hasNotification: true },
  ];

  useEffect(() => {
    if (currentView === 'Communication' && commTab === 'chat') {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, currentView, commTab]);
  useEffect(() => {
    (async () => {
      try {
        const u = await apiMe();
        setCurrentUserId(u.id);
      } catch {}
      try {
        const users = await listUsers();
        // pick a stable receiver for demo chat: support@autosold.com if exists, otherwise first non-admin
        const support = users.find((x) => x.email === 'support@autosold.com') ?? users.find((x) => x.role !== 'ADMIN');
        setSupportReceiverId(support?.id ?? null);
      } catch {}
      try {
        const notifs = await listNotifications();
        setNotifications(notifs);
      } catch {}
    })();
  }, []);

  const loadCars = async (q?: string) => {
    setCarsLoading(true);
    try {
      const items = await listCars({ search: q?.trim() ? q.trim() : undefined });
      const mapped = items.map((c) => ({
        id: c.id,
        name: c.name,
        type: c.type,
        garageNo: c.garageNo,
        image: c.imageUrl ?? 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
        status: c.status === 'AVAILABLE' ? 'Available' : c.status === 'RESERVED' ? 'Reserved' : 'Sold',
        price: `$${Math.round(c.price).toLocaleString()}`,
        quantity: c.quantity
      }));
      setCars(mapped);
    } finally {
      setCarsLoading(false);
    }
  };

  useEffect(() => {
    // keep cars in sync with search bar while on inventory view
    if (currentView === 'Mng Cars' || currentView === 'Add Car') {
      loadCars(searchTerm);
    }
  }, [currentView, searchTerm]);


  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const priceNumber = Number(String(newCar.price).replace(/[^0-9.]/g, '')) || 0;
      const statusApi = newCar.status === 'Reserved' ? 'RESERVED' : newCar.status === 'Sold' ? 'SOLD' : 'AVAILABLE';
      const created = await createCar({
        name: newCar.name,
        type: newCar.type,
        garageNo: newCar.garageNo,
        imageUrl: newCar.image || undefined,
        quantity: Number(newCar.quantity) || 1,
        price: priceNumber,
        status: statusApi as any,
      });
      // reload list to keep UI consistent
      await loadCars(searchTerm);
      setCurrentView('Mng Cars');
      // Reset form
      setNewCar({
        name: '',
        type: '',
        garageNo: '',
        price: '',
        quantity: 1,
        image: '',
        status: 'Available'
      });
    } catch (err: any) {
      alert(err?.message ?? 'Failed to add car');
    }
  };

    const handleDeleteCar = async (id: string) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      await deleteCar(id);
      await loadCars(searchTerm);
    } catch (err: any) {
      alert(err?.message ?? 'Failed to delete');
    }
  };

const toggleClientExpand = (id: number) => {
    if (expandedClientId === id) {
      setExpandedClientId(null);
    } else {
      setExpandedClientId(id);
    }
  };

  const handleDeleteUser = (id: number) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const userToAdd = {
      id: users.length + 1,
      name: newUserForm.name,
      email: newUserForm.email,
      role: newUserForm.role,
      lastLogin: "Never",
      status: "Active",
      avatar: `https://ui-avatars.com/api/?name=${newUserForm.name}&background=random`
    };
    setUsers([userToAdd, ...users]);
    setIsUserModalOpen(false);
    setNewUserForm({ name: '', email: '', role: 'Agent' });
  };

  const togglePermission = (permId: string, role: string) => {
    // Prevent removing permissions from Super Admin
    if (role === 'Super Admin') return;

    setRolePermissions(prev => ({
        ...prev,
        [permId]: {
            ...prev[permId],
            [role]: !prev[permId][role]
        }
    }));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMessage = {
        id: chatMessages.length + 1,
        sender: "Me",
        message: chatInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop"
    };
    setChatMessages([...chatMessages, newMessage]);
    setChatInput('');
  };

  // --- VIEW: HOME ---
  const renderHome = () => (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold text-slate-900 mb-8">System Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Card 1: Total Cars */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Total Inventory</p>
              <h3 className="text-3xl font-bold text-slate-900">{cars.reduce((acc, car) => acc + Number(car.quantity || 1), 0)}</h3>
              <p className="text-green-600 text-xs font-medium mt-2 flex items-center">
                <span className="bg-green-100 px-1.5 py-0.5 rounded mr-1">↑ 12%</span> 
                vs last month
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <Car className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600"></div>
        </div>

        {/* Card 2: Cars Sold */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Cars Sold</p>
              <h3 className="text-3xl font-bold text-slate-900">856</h3>
              <p className="text-green-600 text-xs font-medium mt-2 flex items-center">
                <span className="bg-green-100 px-1.5 py-0.5 rounded mr-1">↑ 8%</span> 
                vs last month
              </p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl">
              <ShoppingBag className="w-8 h-8 text-indigo-600" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-600"></div>
        </div>

        {/* Card 3: Active Users */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-sm font-medium mb-1">Active Users</p>
              <h3 className="text-3xl font-bold text-slate-900">{users.length}</h3>
              <p className="text-red-500 text-xs font-medium mt-2 flex items-center">
                <span className="bg-red-100 px-1.5 py-0.5 rounded mr-1">↓ 2%</span> 
                vs last month
              </p>
            </div>
            <div className="p-3 bg-orange-50 rounded-xl">
              <Users className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-orange-500"></div>
        </div>
      </div>
    </div>
  );

  // --- VIEW: COMMUNICATION ---
  const renderCommunication = () => (
    <div className="max-w-7xl mx-auto h-[calc(100vh-140px)] animate-in fade-in duration-500 flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Communication Hub</h1>
          <p className="text-slate-500 text-sm mt-1">Manage appointments and coordinate with the team.</p>
        </div>
        
        {/* Tab Switcher */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center">
            <button 
                onClick={() => setCommTab('appointments')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    commTab === 'appointments' 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
            >
                Appointments
            </button>
            <button 
                onClick={() => setCommTab('chat')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                    commTab === 'chat' 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
            >
                Team Chat
                <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full">2</span>
            </button>
        </div>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex">
        
        {/* --- TAB CONTENT: APPOINTMENTS --- */}
        {commTab === 'appointments' && (
            <div className="w-full overflow-y-auto p-6">
                <div className="grid gap-4">
                    {APPOINTMENTS_DATA.map((apt) => (
                        <div key={apt.id} className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between hover:bg-indigo-50/30 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img src={apt.avatar} alt={apt.client} className="w-12 h-12 rounded-full object-cover" />
                                    <div className="absolute -bottom-1 -right-1 bg-white p-0.5 rounded-full">
                                        <div className="bg-green-500 w-3 h-3 rounded-full"></div>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900">{apt.client}</h4>
                                    <p className="text-sm text-slate-500 flex items-center gap-2">
                                        <span className="text-indigo-600 font-medium">{apt.type}</span>
                                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                        {apt.vehicle}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <div className="flex items-center justify-end gap-2 text-slate-700 font-medium">
                                        <Calendar className="w-4 h-4 text-slate-400" />
                                        {apt.date}
                                    </div>
                                    <div className="flex items-center justify-end gap-2 text-slate-500 text-sm mt-1">
                                        <Clock className="w-3 h-3" />
                                        {apt.time}
                                    </div>
                                </div>
                                
                                <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                    apt.status === 'Confirmed' 
                                    ? 'bg-green-50 text-green-700 border-green-100' 
                                    : 'bg-yellow-50 text-yellow-700 border-yellow-100'
                                }`}>
                                    {apt.status}
                                </div>

                                <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
                                        <Phone className="w-4 h-4" />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors">
                                        <Check className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- TAB CONTENT: TEAM CHAT --- */}
        {commTab === 'chat' && (
            <div className="w-full flex h-full">
                {/* Chat Sidebar */}
                <div className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col hidden md:flex">
                    <div className="p-4 border-b border-slate-200">
                        <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wider mb-4">Channels</h3>
                        <div className="space-y-1">
                            <button className="w-full text-left px-3 py-2 rounded-lg bg-indigo-100 text-indigo-700 font-medium text-sm flex items-center gap-2">
                                <Hash className="w-4 h-4" />
                                General
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 font-medium text-sm flex items-center gap-2 transition-colors">
                                <Hash className="w-4 h-4" />
                                Sales Team
                            </button>
                            <button className="w-full text-left px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 font-medium text-sm flex items-center gap-2 transition-colors">
                                <Hash className="w-4 h-4" />
                                Inventory Ops
                            </button>
                        </div>

                        <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wider mt-8 mb-4">Direct Messages</h3>
                        <div className="space-y-2">
                            {users.slice(1).map(u => (
                                <button key={u.id} className="w-full flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-200/50 transition-colors">
                                    <div className="relative">
                                        <img src={u.avatar} className="w-8 h-8 rounded-full" alt={u.name} />
                                        <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-50 ${u.status === 'Active' ? 'bg-green-500' : 'bg-slate-400'}`}></div>
                                    </div>
                                    <span className="text-sm text-slate-700 font-medium truncate">{u.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-white relative">
                    {/* Chat Header */}
                    <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
                        <div className="flex items-center gap-2">
                            <Hash className="w-5 h-5 text-slate-400" />
                            <span className="font-bold text-slate-900">General</span>
                            <span className="text-slate-400 text-sm font-normal ml-2">Team wide announcements and discussion</span>
                        </div>
                        <div className="flex -space-x-2">
                            {users.map(u => (
                                <img key={u.id} src={u.avatar} className="w-8 h-8 rounded-full border-2 border-white" title={u.name} />
                            ))}
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
                        {chatMessages.map((msg) => (
                            <div key={msg.id} className={`flex gap-4 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                                <img src={msg.avatar} className="w-10 h-10 rounded-full flex-shrink-0 self-end mb-1" />
                                <div className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'} max-w-[70%]`}>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-slate-700">{msg.sender}</span>
                                        <span className="text-[10px] text-slate-400">{msg.time}</span>
                                    </div>
                                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                                        msg.isMe 
                                        ? 'bg-indigo-600 text-white rounded-br-none' 
                                        : 'bg-white border border-slate-100 text-slate-700 rounded-bl-none'
                                    }`}>
                                        {msg.message}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-slate-200 bg-white">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-200 focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-400 transition-all">
                             <button type="button" className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-200 rounded-lg transition-colors">
                                <Plus className="w-5 h-5" />
                             </button>
                             <input 
                                type="text" 
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                placeholder="Type your message here..."
                                className="flex-1 bg-transparent border-none focus:outline-none text-slate-700 placeholder:text-slate-400 text-sm"
                             />
                             <button 
                                type="submit" 
                                disabled={!chatInput.trim()}
                                className={`p-2 rounded-lg transition-all ${
                                    chatInput.trim() 
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md' 
                                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                }`}
                             >
                                <Send className="w-4 h-4" />
                             </button>
                        </form>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );

  // --- VIEW: ADD CAR ---
  const renderAddCar = () => (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => setCurrentView('Mng Cars')}
        className="mb-6 flex items-center text-slate-500 hover:text-slate-900 transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Inventory
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Add New Vehicle</h2>
            <p className="text-slate-500 text-sm mt-1">Enter the details for the new showroom addition.</p>
          </div>
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Car className="w-6 h-6 text-indigo-600" />
          </div>
        </div>

        <form onSubmit={handleAddCar} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left Column - Image Preview */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle Image URL</label>
                <div className="relative">
                   <ImageIcon className="absolute top-3 left-3 w-5 h-5 text-slate-400" />
                   <input 
                    type="url" 
                    required
                    value={newCar.image}
                    onChange={(e) => setNewCar({...newCar, image: e.target.value})}
                    placeholder="https://example.com/car-image.jpg"
                    className="pl-10 w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="aspect-video w-full bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center overflow-hidden relative group">
                {newCar.image ? (
                  <img src={newCar.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).style.display = 'none'} />
                ) : (
                  <div className="text-center p-6">
                    <Car className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm text-slate-500">Image preview will appear here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle Name (Model)</label>
                <input 
                  type="text" 
                  required
                  value={newCar.name}
                  onChange={(e) => setNewCar({...newCar, name: e.target.value})}
                  placeholder="e.g. Mercedes-Benz C300"
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                  <select 
                    value={newCar.type}
                    onChange={(e) => setNewCar({...newCar, type: e.target.value})}
                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm bg-white"
                  >
                    <option value="">Select Type</option>
                    <option value="Luxury SUV">Luxury SUV</option>
                    <option value="Sport Coupe">Sport Coupe</option>
                    <option value="Luxury Sedan">Luxury Sedan</option>
                    <option value="Electric Sedan">Electric Sedan</option>
                    <option value="Electric SUV">Electric SUV</option>
                  </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Garage No.</label>
                   <div className="relative">
                    <MapPin className="absolute top-3 left-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={newCar.garageNo}
                      onChange={(e) => setNewCar({...newCar, garageNo: e.target.value})}
                      placeholder="e.g. A-01"
                      className="pl-9 w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                    />
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Price</label>
                   <div className="relative">
                    <DollarSign className="absolute top-3 left-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      required
                      value={newCar.price}
                      onChange={(e) => setNewCar({...newCar, price: e.target.value})}
                      placeholder="120,000"
                      className="pl-9 w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                    />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Quantity (Adet)</label>
                   <div className="relative">
                    <Hash className="absolute top-3 left-3 w-4 h-4 text-slate-400" />
                    <input 
                      type="number" 
                      min="1"
                      required
                      value={newCar.quantity}
                      onChange={(e) => setNewCar({...newCar, quantity: parseInt(e.target.value)})}
                      className="pl-9 w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                    />
                   </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                <div className="flex gap-4">
                  {['Available', 'Reserved', 'Maintenance'].map((status) => (
                    <label key={status} className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="status" 
                        checked={newCar.status === status}
                        onChange={() => setNewCar({...newCar, status})}
                        className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500" 
                      />
                      <span className="ml-2 text-sm text-slate-600">{status}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button 
              type="button"
              onClick={() => setCurrentView('Mng Cars')}
              className="px-6 py-2.5 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Vehicle
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // --- VIEW: MANAGE SALES / CLIENTS ---
  const renderMngSales = () => (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Sales & Client History</h1>
          <p className="text-slate-500 text-sm mt-1">Track purchases, client activity, and sales performance.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-white border border-slate-200 rounded-lg px-4 py-2 flex items-center gap-3 shadow-sm">
             <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-xs font-semibold text-slate-600">Total Clients: {CLIENT_SALES_DATA.length}</span>
             </div>
             <div className="h-4 w-px bg-slate-200"></div>
             <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                <span className="text-xs font-semibold text-slate-600">Total Rev: $823k</span>
             </div>
           </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-4">Client Details</div>
          <div className="col-span-2 text-center">Purchased Cars</div>
          <div className="col-span-4">Last Purchase Info</div>
          <div className="col-span-2 text-right">Total Spent</div>
        </div>

        <div className="divide-y divide-slate-100">
          {CLIENT_SALES_DATA.map((client) => (
            <div key={client.id} className="group">
              <div 
                onClick={() => toggleClientExpand(client.id)}
                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-indigo-50/50 transition-colors cursor-pointer"
              >
                {/* Client Info */}
                <div className="col-span-4 flex items-center gap-4">
                  <div className="relative">
                    <img src={client.avatar} alt={client.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{client.name}</h3>
                    <p className="text-xs text-slate-500">{client.email}</p>
                  </div>
                </div>

                {/* Purchase Count */}
                <div className="col-span-2 flex justify-center">
                  <span className="bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full text-xs font-bold">
                    {client.totalCars} Vehicles
                  </span>
                </div>

                {/* Quick Last Purchase Info */}
                <div className="col-span-4 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-slate-400" />
                    <span className="truncate">{client.history[0].car}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                     <Calendar className="w-3 h-3" />
                     <span>{client.history[0].date}</span>
                  </div>
                </div>

                {/* Total and Toggle */}
                <div className="col-span-2 flex items-center justify-end gap-4">
                  <span className="text-sm font-bold text-slate-900">{client.totalSpent}</span>
                  {expandedClientId === client.id ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-300 group-hover:text-indigo-500" />
                  )}
                </div>
              </div>

              {/* Expanded History Details */}
              {expandedClientId === client.id && (
                <div className="bg-slate-50/80 px-6 py-4 border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
                   <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 ml-14">Purchase History</h4>
                   <div className="space-y-3 ml-14">
                      {client.history.map((purchase, idx) => (
                        <div key={idx} className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                           <div className="flex items-center gap-3">
                              <div className="p-2 bg-indigo-50 rounded-lg">
                                <Car className="w-4 h-4 text-indigo-600" />
                              </div>
                              <span className="font-medium text-slate-700 text-sm">{purchase.car}</span>
                           </div>
                           <div className="flex items-center gap-6">
                              <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">
                                <Calendar className="w-3 h-3" />
                                {purchase.date}
                              </div>
                              <span className="text-sm font-bold text-slate-900 w-20 text-right">{purchase.price}</span>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: MANAGE USERS ---
  const renderMngUsers = () => (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage system access, roles, and user activity.</p>
        </div>
        <button 
          onClick={() => setIsUserModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium text-sm"
        >
          <UserPlus className="w-5 h-5" />
          Add User
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase font-semibold text-slate-500">
            <tr>
              <th className="px-6 py-4">User Details</th>
              <th className="px-6 py-4">Role & Permissions</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Login</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                    <div>
                      <h3 className="font-semibold text-slate-900">{user.name}</h3>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    user.role === 'Super Admin' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                    user.role === 'Sales Manager' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                    'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`}></span>
                    <span className="text-slate-700">{user.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {user.lastLogin}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleDeleteUser(user.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete User"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsUserModalOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="text-lg font-bold text-slate-900">Add New User</h3>
              <button onClick={() => setIsUserModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={newUserForm.name}
                  onChange={(e) => setNewUserForm({...newUserForm, name: e.target.value})}
                  className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={newUserForm.email}
                  onChange={(e) => setNewUserForm({...newUserForm, email: e.target.value})}
                  className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                  placeholder="john@autosold.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                <select 
                  value={newUserForm.role}
                  onChange={(e) => setNewUserForm({...newUserForm, role: e.target.value})}
                  className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm bg-white"
                >
                  <option value="Agent">Agent</option>
                  <option value="Sales Manager">Sales Manager</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Support">Support</option>
                </select>
              </div>
              <div className="pt-2">
                <button type="submit" className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  // --- VIEW: MANAGE PERMISSIONS ---
  const renderMngPermissions = () => (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Access Control</h1>
          <p className="text-slate-500 text-sm mt-1">Configure system permissions for different user roles.</p>
        </div>
        <div className="bg-yellow-50 text-yellow-800 px-4 py-2 rounded-lg text-xs font-medium border border-yellow-200 flex items-center gap-2">
           <AlertCircle className="w-4 h-4" />
           <span>Changes affect all users immediately.</span>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-6 bg-slate-50 border-b border-slate-200 divide-x divide-slate-200">
          <div className="col-span-2 px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
            Permission
          </div>
          {ROLES.map(role => (
            <div key={role} className="col-span-1 px-2 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-center gap-2">
               {role === 'Super Admin' && <ShieldCheck className="w-3 h-3 text-indigo-600" />}
               {role}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="divide-y divide-slate-100">
          {PERMISSION_CATEGORIES.map((category, catIdx) => (
            <React.Fragment key={catIdx}>
              {/* Category Header */}
              <div className="bg-slate-50/50 px-6 py-2 border-y border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{category.category}</h4>
              </div>
              
              {/* Permission Items */}
              {category.items.map((item) => (
                <div key={item.id} className="grid grid-cols-6 divide-x divide-slate-100 hover:bg-slate-50/30 transition-colors group">
                  <div className="col-span-2 px-6 py-4 flex items-center text-sm font-medium text-slate-700">
                    {item.label}
                  </div>
                  {ROLES.map(role => {
                    const isEnabled = rolePermissions[item.id]?.[role];
                    const isSuperAdmin = role === 'Super Admin';
                    return (
                      <div 
                        key={`${item.id}-${role}`} 
                        onClick={() => togglePermission(item.id, role)}
                        className={`col-span-1 flex items-center justify-center p-2 cursor-pointer transition-colors ${
                          isSuperAdmin ? 'cursor-not-allowed bg-slate-50/50' : 'hover:bg-indigo-50/50'
                        }`}
                      >
                         <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                            isEnabled 
                              ? 'bg-indigo-600 text-white shadow-sm' 
                              : 'bg-slate-100 text-slate-300'
                         }`}>
                            {isEnabled ? <CheckCircle className="w-5 h-5" /> : <X className="w-4 h-4" />}
                         </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );

  // --- VIEW: MANAGE CARS ---
  const renderMngCars = () => (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vehicle Inventory</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your showroom, prices and garage assignments.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Filter className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCurrentView('Add Car')}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium text-sm"
          >
            <Plus className="w-5 h-5" />
            Add New Car
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-indigo-200 transition-all duration-300">
            {/* Car Photo */}
            <div className="relative h-56 overflow-hidden bg-slate-100">
              <img 
                src={car.image} 
                alt={car.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop'; // Fallback
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 flex items-center">
                 <button className="p-1.5 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-indigo-600 transition-colors">
                    <MoreVertical className="w-4 h-4" />
                 </button>
                 <button
                   onClick={() => handleDeleteCar(String(car.id))}
                   className="ml-2 p-1.5 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-red-600 transition-colors"
                   title="Delete"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
              </div>
              <div className="absolute top-3 left-3 flex gap-2">
                <span className={`px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm ${
                  car.status === 'Available' ? 'bg-green-500 text-white' :
                  car.status === 'Sold' ? 'bg-slate-800 text-white' :
                  car.status === 'Reserved' ? 'bg-orange-500 text-white' :
                  'bg-red-500 text-white'
                }`}>
                  {car.status}
                </span>
                {/* Quantity Badge if > 1 */}
                {(car.quantity && car.quantity > 1) && (
                  <span className="px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm bg-blue-500 text-white">
                    x{car.quantity}
                  </span>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="p-5">
              <div className="mb-4">
                <p className="text-xs font-semibold tracking-wide text-indigo-600 uppercase mb-1">{car.type || 'Vehicle'}</p>
                <h3 className="text-lg font-bold text-slate-900 truncate">{car.name}</h3>
                <p className="text-slate-500 font-medium text-sm">{car.price}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-600 text-sm bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-medium">Garage: <span className="text-slate-900">{car.garageNo}</span></span>
                </div>
                <button className="text-sm font-medium text-indigo-600 hover:text-indigo-800 hover:underline">
                  Edit Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // --- CONTENT SWITCHER ---
  const renderContent = () => {
    switch (currentView) {
      case 'Home': return renderHome();
      case 'Mng Cars': return renderMngCars();
      case 'Add Car': return renderAddCar();
      case 'Mng Sales': return renderMngSales();
      case 'Mng Users': return renderMngUsers();
      case 'Mng Permissions': return renderMngPermissions();
      case 'Communication': return renderCommunication();
      default: return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 z-40 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-indigo-950 text-white transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* 1. Site Name & Logo */}
        <div className="h-20 flex items-center px-6 border-b border-indigo-900/50">
          <div className="bg-indigo-600 p-1.5 rounded-lg mr-3">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Autosold</span>
        </div>

        {/* 2. Admin Avatar & Info */}
        <div className="flex flex-col items-center py-8 border-b border-indigo-900/50 bg-indigo-900/20">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Admin Avatar" 
              className="w-20 h-20 rounded-full border-4 border-indigo-800 shadow-lg object-cover"
            />
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 border-2 border-indigo-900 rounded-full"></div>
          </div>
          <h3 className="mt-4 font-semibold text-lg">Alex Morgan</h3>
          <span className="text-indigo-300 text-sm font-medium bg-indigo-900/50 px-3 py-0.5 rounded-full mt-1">Super Admin</span>
        </div>

        {/* 3. Menu Items */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentView(item.label);
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                (currentView === item.label || (currentView === 'Add Car' && item.label === 'Mng Cars'))
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-indigo-200 hover:bg-indigo-900 hover:text-white'
              }`}
            >
              <item.icon className={`w-5 h-5 ${(currentView === item.label || (currentView === 'Add Car' && item.label === 'Mng Cars')) ? 'text-white' : 'text-indigo-400 group-hover:text-white'}`} />
              {item.label}
              {item.hasNotification && (
                <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout Button at Bottom */}
        <div className="p-4 border-t border-indigo-900/50">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-indigo-300 hover:bg-indigo-900 hover:text-white rounded-lg transition-colors text-sm font-medium"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden text-slate-500 hover:text-slate-700"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex items-center gap-2 text-slate-400 bg-slate-100 px-4 py-2 rounded-full w-96">
              <Search className="w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search cars, clients, or users..." 
                className="bg-transparent border-none focus:outline-none text-sm text-slate-600 w-full placeholder:text-slate-400"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-6 h-6" />
              {notifications.some((n:any)=>!n.isRead) && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">Dashboard</p>
              <p className="text-xs text-slate-500">{currentView === 'Add Car' ? 'Add Vehicle' : currentView}</p>
            </div>
          </div>
        </header>

        {/* Dashboard Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
           {renderContent()}
        </main>
      </div>
    </div>
  );
};