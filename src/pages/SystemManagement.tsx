import React from 'react'
import { Card, Row, Col, Button, Space } from 'antd'
import { UserOutlined, SafetyOutlined, KeyOutlined, SettingOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const SystemManagement: React.FC = () => {
  const navigate = useNavigate()

  const modules = [
    {
      title: '用户管理',
      description: '管理系统用户信息、权限分配',
      icon: <UserOutlined style={{ fontSize: 32, color: '#1890ff' }} />,
      path: '/system/users',
      color: '#1890ff'
    },
    {
      title: '角色管理',
      description: '配置系统角色、权限组合',
      icon: <SafetyOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
      path: '/system/roles',
      color: '#52c41a'
    },
    {
      title: '权限管理',
      description: '设置系统功能权限、访问控制',
      icon: <KeyOutlined style={{ fontSize: 32, color: '#faad14' }} />,
      path: '/system/permissions',
      color: '#faad14'
    }
  ]

  return (
    <div style={{ background: 'transparent' }}>
      {/* 页面标题 */}
      <Card 
        style={{ 
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          border: '1px solid #f0f0f0',
          marginBottom: '16px'
        }}
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <SettingOutlined style={{ fontSize: 48, color: '#1890ff', marginBottom: 16 }} />
          <h1 style={{ fontSize: 24, fontWeight: 500, margin: 0, color: '#262626' }}>
            系统管理
          </h1>
          <p style={{ fontSize: 14, color: '#8c8c8c', margin: '8px 0 0 0' }}>
            管理系统用户、角色和权限配置
          </p>
        </div>
      </Card>

      {/* 功能模块 */}
      <Row gutter={[24, 24]}>
        {modules.map((module, index) => (
          <Col xs={24} md={12} lg={8} key={index}>
            <Card
              hoverable
              style={{
                background: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 1px 4px rgba(0,21,41,.08)',
                border: '1px solid #f0f0f0',
                height: '200px',
                display: 'flex',
                flexDirection: 'column'
              }}
              styles={{ body: {
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
                padding: '24px'
              } }}
            >
              <div>
                <div style={{ marginBottom: 16 }}>
                  {module.icon}
                </div>
                <h3 style={{ 
                  fontSize: 18, 
                  fontWeight: 500, 
                  margin: '0 0 8px 0',
                  color: '#262626'
                }}>
                  {module.title}
                </h3>
                <p style={{ 
                  fontSize: 14, 
                  color: '#8c8c8c', 
                  margin: 0,
                  lineHeight: 1.5
                }}>
                  {module.description}
                </p>
              </div>
              <Button 
                type="primary" 
                size="large"
                style={{ 
                  marginTop: 16,
                  backgroundColor: module.color,
                  borderColor: module.color
                }}
                onClick={() => navigate(module.path)}
              >
                进入管理
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 系统信息 */}
      <Card 
        title="系统信息"
        style={{ 
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          border: '1px solid #f0f0f0',
          marginTop: '24px'
        }}
      >
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: 24, fontWeight: 500, color: '#1890ff' }}>156</div>
              <div style={{ fontSize: 14, color: '#8c8c8c', marginTop: 4 }}>总用户数</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: 24, fontWeight: 500, color: '#52c41a' }}>8</div>
              <div style={{ fontSize: 14, color: '#8c8c8c', marginTop: 4 }}>系统角色</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: 24, fontWeight: 500, color: '#faad14' }}>32</div>
              <div style={{ fontSize: 14, color: '#8c8c8c', marginTop: 4 }}>权限数量</div>
            </div>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: 24, fontWeight: 500, color: '#ff4d4f' }}>24</div>
              <div style={{ fontSize: 14, color: '#8c8c8c', marginTop: 4 }}>在线用户</div>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

export default SystemManagement