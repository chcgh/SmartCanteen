import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button, Dropdown, Avatar, Space, message, Modal, Descriptions, Form, Input, Select, Switch, Row, Col } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  SettingOutlined,
  UserOutlined,
  SafetyOutlined,
  KeyOutlined,
  LogoutOutlined,
  BellOutlined
} from '@ant-design/icons'
import type { MenuProps } from 'antd'

// 导入页面组件
import Home from './pages/Home'
import Login from './pages/Login'
import SystemManagement from './pages/SystemManagement'
import UserManagement from './pages/system/UserManagement'
import RoleManagement from './pages/system/RoleManagement'
import PermissionManagement from './pages/system/PermissionManagement'
import Breadcrumb from './components/Breadcrumb'

const { Header, Sider, Content } = Layout

// 主布局组件
const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [openKeys, setOpenKeys] = useState<string[]>([])
  const [profileModalVisible, setProfileModalVisible] = useState(false)
  const [settingsModalVisible, setSettingsModalVisible] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const [form] = Form.useForm()

  // 菜单配置
  const menuItems: MenuProps['items'] = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: '首页',
    },
    {
      key: '/system',
      icon: <SettingOutlined />,
      label: '系统管理',
      children: [
        {
          key: '/system/users',
          icon: <UserOutlined />,
          label: '用户管理',
        },
        {
          key: '/system/roles',
          icon: <SafetyOutlined />,
          label: '角色管理',
        },
        {
          key: '/system/permissions',
          icon: <KeyOutlined />,
          label: '权限管理',
        },
      ],
    },
  ]

  // 模拟用户数据
  const currentUser = {
    id: 'U001',
    userName: '管理员',
    email: 'admin@smartcanteen.com',
    phone: '138****8888',
    role: '超级管理员',
    department: '系统管理部',
    createTime: '2024-01-01 10:00:00',
    lastLogin: '2024-01-30 14:30:00'
  }

  // 处理菜单点击事件
  const handleMenuClick = ({ key }: { key: string }) => {
    switch (key) {
      case 'profile':
        setProfileModalVisible(true)
        break
      case 'settings':
        setSettingsModalVisible(true)
        break
      case 'logout':
        message.success('退出登录成功')
        navigate('/login')
        break
    }
  }

  // 用户下拉菜单
  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人信息',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ]

  // 获取当前选中的菜单项
  const getSelectedKeys = () => {
    const path = location.pathname
    if (path.startsWith('/system/')) {
      return [path]
    }
    return [path]
  }

  // 初始化展开的菜单项
  React.useEffect(() => {
    const path = location.pathname
    if (path.startsWith('/system')) {
      setOpenKeys(['/system'])
    }
  }, [location.pathname])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 侧边栏 */}
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed} 
        style={{ background: '#fff' }}
        width={256}
      >
        {/* Logo区域 */}
        <div style={{ 
          height: 64, 
          margin: 16, 
          background: '#f0f2f5',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#1890ff',
          fontWeight: 'bold',
          fontSize: collapsed ? 14 : 16
        }}>
          {collapsed ? 'SC' : '智慧食堂'}
        </div>
        
        {/* 菜单 */}
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={getSelectedKeys()}
          openKeys={openKeys}
          onOpenChange={(keys) => setOpenKeys(keys)}
          items={menuItems}
          onClick={({ key }) => {
            navigate(key)
          }}
          style={{ 
            background: '#fff',
            border: 'none'
          }}
        />
      </Sider>

      <Layout>
        {/* 顶部栏 */}
        <Header style={{ 
          padding: '0 24px', 
          background: '#fff', 
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
          
          <Space size={16}>
            <Button 
              type="text" 
              icon={<BellOutlined />} 
              style={{ fontSize: '16px' }}
            />
            <Dropdown 
              menu={{ items: userMenuItems, onClick: handleMenuClick }} 
              placement="bottomRight"
            >
              <Space style={{ cursor: 'pointer' }}>
                <Avatar size={32} icon={<UserOutlined />} />
                <span style={{ color: '#262626' }}>管理员</span>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* 主内容区 */}
        <Content style={{
          background: 'transparent',
          margin: '16px',
          minHeight: 'calc(100vh - 112px)'
        }}>
          <Breadcrumb />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/system" element={<SystemManagement />} />
            <Route path="/system/users" element={<UserManagement />} />
            <Route path="/system/roles" element={<RoleManagement />} />
            <Route path="/system/permissions" element={<PermissionManagement />} />
          </Routes>
        </Content>
      </Layout>

      {/* 个人信息模态框 */}
      <Modal
        title="个人信息"
        open={profileModalVisible}
        onCancel={() => setProfileModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setProfileModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        <Descriptions column={2} bordered>
          <Descriptions.Item label="用户ID">{currentUser.id}</Descriptions.Item>
          <Descriptions.Item label="用户名">{currentUser.userName}</Descriptions.Item>
          <Descriptions.Item label="邮箱">{currentUser.email}</Descriptions.Item>
          <Descriptions.Item label="手机号">{currentUser.phone}</Descriptions.Item>
          <Descriptions.Item label="角色">{currentUser.role}</Descriptions.Item>
          <Descriptions.Item label="部门">{currentUser.department}</Descriptions.Item>
          <Descriptions.Item label="创建时间">{currentUser.createTime}</Descriptions.Item>
          <Descriptions.Item label="最后登录">{currentUser.lastLogin}</Descriptions.Item>
        </Descriptions>
      </Modal>

      {/* 系统设置模态框 */}
      <Modal
        title="系统设置"
        open={settingsModalVisible}
        onCancel={() => setSettingsModalVisible(false)}
        onOk={() => {
          form.validateFields().then(() => {
            message.success('设置保存成功！')
            setSettingsModalVisible(false)
          })
        }}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            theme: 'light',
            language: 'zh-CN',
            autoSave: true,
            notifications: true,
            pageSize: 10
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="theme"
                label="主题设置"
              >
                <Select>
                  <Select.Option value="light">浅色主题</Select.Option>
                  <Select.Option value="dark">深色主题</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="language"
                label="语言设置"
              >
                <Select>
                  <Select.Option value="zh-CN">简体中文</Select.Option>
                  <Select.Option value="en-US">English</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="pageSize"
                label="每页显示条数"
              >
                <Select>
                  <Select.Option value={10}>10条/页</Select.Option>
                  <Select.Option value={20}>20条/页</Select.Option>
                  <Select.Option value={50}>50条/页</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="autoSave"
                label="自动保存"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            name="notifications"
            label="消息通知"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  )
}

// 主应用组件
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </Router>
  )
}

export default App