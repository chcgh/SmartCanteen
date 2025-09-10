import React from 'react'
import { Card, Row, Col, Statistic, List, Avatar, Tag, Space, Button } from 'antd'
import {
  UserOutlined,
  TeamOutlined,
  SafetyOutlined,
  KeyOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  PlusOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  ClockCircleOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { formatDate } from '../lib/utils'

const Home: React.FC = () => {
  const navigate = useNavigate()

  // 模拟数据
  const statsData = [
    {
      title: '总用户数',
      value: 1256,
      precision: 0,
      valueStyle: { color: '#3f8600' },
      prefix: <ArrowUpOutlined />,
      suffix: '人',
      description: '较昨日 +12%'
    },
    {
      title: '在线用户',
      value: 89,
      precision: 0,
      valueStyle: { color: '#1890ff' },
      suffix: '人',
      description: '实时统计'
    },
    {
      title: '系统角色',
      value: 8,
      precision: 0,
      valueStyle: { color: '#722ed1' },
      suffix: '个',
      description: '权限分组'
    },
    {
      title: '权限数量',
      value: 32,
      precision: 0,
      valueStyle: { color: '#fa8c16' },
      suffix: '项',
      description: '功能权限'
    }
  ]

  const quickActions = [
    {
      title: '新增用户',
      description: '添加新的系统用户',
      icon: <UserOutlined style={{ fontSize: 24, color: '#1890ff' }} />,
      action: () => navigate('/system/users')
    },
    {
      title: '角色管理',
      description: '配置用户角色权限',
      icon: <SafetyOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
      action: () => navigate('/system/roles')
    },
    {
      title: '系统设置',
      description: '修改系统配置参数',
      icon: <SettingOutlined style={{ fontSize: 24, color: '#faad14' }} />,
      action: () => navigate('/system')
    }
  ]

  const recentActivities = [
    {
      id: 1,
      user: '张三',
      action: '登录系统',
      type: 'login',
      time: '2024-01-15 14:30:25'
    },
    {
      id: 2,
      user: '李四',
      action: '编辑用户信息',
      type: 'edit',
      time: '2024-01-15 14:25:18'
    },
    {
      id: 3,
      user: '王五',
      action: '新增角色',
      type: 'create',
      time: '2024-01-15 14:20:12'
    },
    {
      id: 4,
      user: '赵六',
      action: '删除权限',
      type: 'delete',
      time: '2024-01-15 14:15:08'
    },
    {
      id: 5,
      user: '钱七',
      action: '登录系统',
      type: 'login',
      time: '2024-01-15 14:10:03'
    }
  ]

  const systemStatus = [
    {
      title: 'CPU使用率',
      value: 45,
      unit: '%',
      status: 'normal'
    },
    {
      title: '内存使用率',
      value: 68,
      unit: '%',
      status: 'warning'
    },
    {
      title: '磁盘使用率',
      value: 32,
      unit: '%',
      status: 'normal'
    }
  ]

  const getActionTypeTag = (type: string) => {
    const typeMap: Record<string, { color: string; text: string }> = {
      login: { color: 'blue', text: '登录' },
      edit: { color: 'orange', text: '编辑' },
      create: { color: 'green', text: '新增' },
      delete: { color: 'red', text: '删除' }
    }
    const config = typeMap[type] || { color: 'default', text: '未知' }
    return <Tag color={config.color}>{config.text}</Tag>
  }

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      normal: '#52c41a',
      warning: '#faad14',
      error: '#ff4d4f'
    }
    return colorMap[status] || '#d9d9d9'
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 欢迎信息 */}
      <Card 
        style={{ 
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          border: '1px solid #f0f0f0',
          marginBottom: '16px'
        }}
      >
        <Row align="middle" justify="space-between">
          <Col>
            <Space direction="vertical" size={4}>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>
                欢迎回来，管理员！
              </h2>
              <p style={{ margin: 0, color: '#8c8c8c', fontSize: 14 }}>
                今天是 {formatDate(new Date(), 'YYYY年MM月DD日')}，系统运行正常
              </p>
            </Space>
          </Col>
          <Col>
            <div style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#52c41a',
              display: 'inline-block',
              marginRight: 8
            }} />
            <span style={{ color: '#52c41a', fontSize: 14 }}>系统正常</span>
          </Col>
        </Row>
      </Card>

      {/* 数据统计 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        {statsData.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              style={{
                background: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 1px 4px rgba(0,21,41,.08)',
                border: '1px solid #f0f0f0'
              }}
            >
              <Statistic
                title={stat.title}
                value={stat.value}
                precision={stat.precision}
                valueStyle={stat.valueStyle}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
              <div style={{ 
                fontSize: 12, 
                color: '#8c8c8c', 
                marginTop: 8 
              }}>
                {stat.description}
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 功能区域 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        {/* 快捷操作 */}
        <Col xs={24} lg={12}>
          <Card
            title="快捷操作"
            style={{
              background: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 4px rgba(0,21,41,.08)',
              border: '1px solid #f0f0f0',
              height: '320px'
            }}
            styles={{ body: { height: 'calc(100% - 57px)' } }}
          >
            <Row gutter={[12, 8]}>
              {quickActions.map((action, index) => (
                <Col span={24} key={index}>
                  <Card
                    hoverable
                    size="small"
                    style={{ 
                      cursor: 'pointer',
                      height: '70px'
                    }}
                    onClick={action.action}
                    styles={{ body: { 
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      height: '100%',
                      overflow: 'hidden'
                    } }}
                  >
                    <Space size={12}>
                      {action.icon}
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: '2px', color: '#262626' }}>
                          {action.title}
                        </div>
                        <div style={{ color: '#8c8c8c', fontSize: 11, lineHeight: '1.2' }}>
                          {action.description}
                        </div>
                      </div>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        {/* 最近活动 */}
        <Col xs={24} lg={12}>
          <Card
            title="最近活动"
            extra={
              <Button type="link" size="small">
                查看更多
              </Button>
            }
            style={{
              background: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 4px rgba(0,21,41,.08)',
              border: '1px solid #f0f0f0',
              height: '320px'
            }}
            styles={{ body: { height: 'calc(100% - 57px)', padding: 0, overflow: 'hidden' } }}
          >
            <div style={{ height: '100%', overflowY: 'auto' }}>
              <List
                dataSource={recentActivities}
                size="small"
                renderItem={(item) => (
                  <List.Item style={{ padding: '8px 16px' }}>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          size={28} 
                          icon={<UserOutlined />} 
                          style={{ backgroundColor: '#1890ff' }}
                        />
                      }
                      title={
                        <Space size={8}>
                          <span style={{ fontSize: 13 }}>{item.user}</span>
                          {getActionTypeTag(item.type)}
                        </Space>
                      }
                      description={
                        <Space size={6}>
                          <span style={{ fontSize: 11, color: '#8c8c8c' }}>
                            {item.action}
                          </span>
                          <ClockCircleOutlined style={{ fontSize: 11, color: '#d9d9d9' }} />
                          <span style={{ fontSize: 11, color: '#d9d9d9' }}>
                            {item.time}
                          </span>
                        </Space>
                      }
                    />
                  </List.Item>
                )}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 系统状态 */}
      <Row gutter={[16, 16]}>
        {systemStatus.map((status, index) => (
          <Col xs={24} md={8} key={index}>
            <Card
              style={{
                background: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 1px 4px rgba(0,21,41,.08)',
                border: '1px solid #f0f0f0'
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ 
                  fontSize: 24, 
                  fontWeight: 500, 
                  color: getStatusColor(status.status),
                  marginBottom: 8
                }}>
                  {status.value}{status.unit}
                </div>
                <div style={{ fontSize: 14, color: '#8c8c8c' }}>
                  {status.title}
                </div>
                <div style={{
                  width: '100%',
                  height: 4,
                  backgroundColor: '#f0f0f0',
                  borderRadius: 2,
                  marginTop: 12,
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${status.value}%`,
                    height: '100%',
                    backgroundColor: getStatusColor(status.status),
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Home