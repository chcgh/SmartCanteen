import React, { useState } from 'react'
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  Tag,
  Modal,
  Form,
  Select,
  message,
  Popconfirm,
  Row,
  Col,
  Descriptions
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UserOutlined,
  ReloadOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { delay, formatDate, generateId } from '../../lib/utils'

interface User {
  id: string
  userId: string
  userName: string
  email: string
  role: string
  status: 'active' | 'inactive'
  createTime: string
  lastLogin: string
}

const UserManagement: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [form] = Form.useForm()

  // 模拟用户数据
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      userId: 'U001',
      userName: '张三',
      email: 'zhangsan@example.com',
      role: '管理员',
      status: 'active',
      createTime: '2024-01-15 10:30:00',
      lastLogin: '2024-01-30 09:15:00'
    },
    {
      id: '2',
      userId: 'U002',
      userName: '李四',
      email: 'lisi@example.com',
      role: '普通用户',
      status: 'active',
      createTime: '2024-01-16 14:20:00',
      lastLogin: '2024-01-29 16:45:00'
    },
    {
      id: '3',
      userId: 'U003',
      userName: '王五',
      email: 'wangwu@example.com',
      role: '编辑员',
      status: 'inactive',
      createTime: '2024-01-17 09:45:00',
      lastLogin: '2024-01-28 11:20:00'
    },
    {
      id: '4',
      userId: 'U004',
      userName: '赵六',
      email: 'zhaoliu@example.com',
      role: '普通用户',
      status: 'active',
      createTime: '2024-01-18 16:10:00',
      lastLogin: '2024-01-30 14:30:00'
    },
    {
      id: '5',
      userId: 'U005',
      userName: '钱七',
      email: 'qianqi@example.com',
      role: '管理员',
      status: 'active',
      createTime: '2024-01-19 11:25:00',
      lastLogin: '2024-01-30 08:50:00'
    }
  ])

  // 表格列配置
  const columns: ColumnsType<User> = [
    {
      title: '用户ID',
      dataIndex: 'userId',
      key: 'userId',
      width: 100,
      align: 'center'
    },
    {
      title: '用户名',
      dataIndex: 'userName',
      key: 'userName',
      width: 180,
      align: 'center',
      render: (text: string, record: User) => (
        <Space size={4} style={{ whiteSpace: 'nowrap' }}>
          <UserOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
          <span style={{ fontWeight: 500 }}>{text}</span>
          <Tag style={{ margin: 0, fontSize: '11px', padding: '0 4px' }}>
            {record.userId}
          </Tag>
        </Space>
      )
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 200,
      align: 'center'
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 120,
      align: 'center',
      render: (role: string) => {
        const roleColors: Record<string, string> = {
          '管理员': 'red',
          '编辑员': 'orange',
          '普通用户': 'blue'
        }
        return <Tag color={roleColors[role] || 'default'}>{role}</Tag>
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      align: 'center',
      render: (status: string) => {
        const statusMap = {
          'active': { color: 'success', text: '启用' },
          'inactive': { color: 'error', text: '禁用' }
        }
        const config = statusMap[status as keyof typeof statusMap] || { color: 'default', text: '未知' }
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 160,
      align: 'center',
      sorter: true
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      width: 160,
      align: 'center',
      sorter: true
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      align: 'center',
      render: (_: any, record: User) => (
        <Space size={8}>
          <Button 
            type="link" 
            icon={<EyeOutlined />} 
            onClick={() => handleViewDetail(record)} 
            size="small"
          >
            详情
          </Button>
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)} 
            size="small"
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个用户吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              type="link" 
              danger 
              icon={<DeleteOutlined />} 
              size="small"
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 筛选后的用户数据
  const filteredUsers = users.filter(user =>
    user.userName.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase()) ||
    user.userId.toLowerCase().includes(searchText.toLowerCase())
  )

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchText(value)
  }

  // 处理新增用户
  const handleAdd = () => {
    setEditingUser(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑用户
  const handleEdit = (user: User) => {
    setEditingUser(user)
    form.setFieldsValue(user)
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (user: User) => {
    setSelectedUser(user)
    setIsDetailModalVisible(true)
  }

  // 处理删除用户
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      setUsers(users.filter(user => user.id !== id))
      message.success('删除用户成功！')
    } catch (error) {
      message.error('删除用户失败！')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingUser) {
        // 编辑用户
        setUsers(users.map(user => 
          user.id === editingUser.id 
            ? { ...user, ...values }
            : user
        ))
        message.success('编辑用户成功！')
      } else {
        // 新增用户
        const newUser: User = {
          id: generateId(),
          userId: `U${String(users.length + 1).padStart(3, '0')}`,
          ...values,
          createTime: formatDate(new Date()),
          lastLogin: '-'
        }
        setUsers([...users, newUser])
        message.success('新增用户成功！')
      }
      
      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      message.error('操作失败，请重试！')
    } finally {
      setLoading(false)
    }
  }

  // 处理刷新
  const handleRefresh = async () => {
    setLoading(true)
    await delay(500)
    setLoading(false)
    message.success('刷新成功！')
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 筛选操作区 */}
      <Card 
        style={{ 
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          border: '1px solid #f0f0f0',
          marginBottom: '16px'
        }}
      >
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Input.Search
              placeholder="搜索用户名、邮箱或用户ID..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              onSearch={handleSearch}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ maxWidth: 400 }}
            />
          </Col>
          <Col>
            <Space>
              <Button 
                icon={<ReloadOutlined />} 
                onClick={handleRefresh}
                loading={loading}
              >
                刷新
              </Button>
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                onClick={handleAdd}
                size="large"
              >
                新增用户
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据列表区 */}
      <Card 
        style={{ 
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          border: '1px solid #f0f0f0'
        }}
      >
        <Table
          columns={columns}
          dataSource={filteredUsers}
          rowKey="id"
          loading={loading}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
            defaultPageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
          scroll={{ x: 'max-content' }}
        />
      </Card>

      {/* 新增/编辑用户模态框 */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="userName"
                label="用户名"
                rules={[
                  { required: true, message: '请输入用户名！' },
                  { min: 2, max: 20, message: '用户名长度为2-20个字符！' }
                ]}
              >
                <Input placeholder="请输入用户名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="email"
                label="邮箱"
                rules={[
                  { required: true, message: '请输入邮箱！' },
                  { type: 'email', message: '请输入有效的邮箱地址！' }
                ]}
              >
                <Input placeholder="请输入邮箱" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="role"
                label="角色"
                rules={[{ required: true, message: '请选择角色！' }]}
              >
                <Select placeholder="请选择角色">
                  <Select.Option value="管理员">管理员</Select.Option>
                  <Select.Option value="编辑员">编辑员</Select.Option>
                  <Select.Option value="普通用户">普通用户</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="状态"
                rules={[{ required: true, message: '请选择状态！' }]}
              >
                <Select placeholder="请选择状态">
                  <Select.Option value="active">启用</Select.Option>
                  <Select.Option value="inactive">禁用</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setIsModalVisible(false)
                form.resetFields()
              }}>
                取消
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {editingUser ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 用户详情模态框 */}
      <Modal
        title="用户详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {selectedUser && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="用户ID">{selectedUser.userId}</Descriptions.Item>
            <Descriptions.Item label="用户名">{selectedUser.userName}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{selectedUser.email}</Descriptions.Item>
            <Descriptions.Item label="角色">
              <Tag color={selectedUser.role === '管理员' ? 'red' : selectedUser.role === '编辑员' ? 'orange' : 'blue'}>
                {selectedUser.role}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={selectedUser.status === 'active' ? 'success' : 'error'}>
                {selectedUser.status === 'active' ? '启用' : '禁用'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">{selectedUser.createTime}</Descriptions.Item>
            <Descriptions.Item label="最后登录" span={2}>{selectedUser.lastLogin}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default UserManagement