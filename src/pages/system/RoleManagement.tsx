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
  message,
  Popconfirm,
  Row,
  Col,
  Descriptions,
  Tree,
  Divider
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  TeamOutlined,
  ReloadOutlined,
  SettingOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import type { DataNode } from 'antd/es/tree'
import { delay, formatDate, generateId } from '../../lib/utils'

interface Role {
  id: string
  roleCode: string
  roleName: string
  description: string
  userCount: number
  permissions: string[]
  status: 'active' | 'inactive'
  createTime: string
  updateTime: string
}

const RoleManagement: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [isPermissionModalVisible, setIsPermissionModalVisible] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([])
  const [form] = Form.useForm()

  // 权限树数据
  const permissionTreeData: DataNode[] = [
    {
      title: '系统管理',
      key: 'system',
      children: [
        { title: '用户管理', key: 'system:user' },
        { title: '角色管理', key: 'system:role' },
        { title: '权限管理', key: 'system:permission' },
        { title: '系统设置', key: 'system:setting' }
      ]
    },
    {
      title: '食堂管理',
      key: 'canteen',
      children: [
        { title: '菜品管理', key: 'canteen:dish' },
        { title: '套餐管理', key: 'canteen:meal' },
        { title: '营养分析', key: 'canteen:nutrition' },
        { title: '库存管理', key: 'canteen:inventory' }
      ]
    },
    {
      title: '订单管理',
      key: 'order',
      children: [
        { title: '订单查询', key: 'order:query' },
        { title: '订单统计', key: 'order:statistics' },
        { title: '退款管理', key: 'order:refund' }
      ]
    },
    {
      title: '财务管理',
      key: 'finance',
      children: [
        { title: '收支统计', key: 'finance:statistics' },
        { title: '财务报表', key: 'finance:report' },
        { title: '结算管理', key: 'finance:settlement' }
      ]
    },
    {
      title: '数据分析',
      key: 'analytics',
      children: [
        { title: '销售分析', key: 'analytics:sales' },
        { title: '用户分析', key: 'analytics:user' },
        { title: '趋势分析', key: 'analytics:trend' }
      ]
    }
  ]

  // 模拟角色数据
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      roleCode: 'ADMIN',
      roleName: '超级管理员',
      description: '拥有系统所有权限',
      userCount: 2,
      permissions: ['system', 'canteen', 'order', 'finance', 'analytics'],
      status: 'active',
      createTime: '2024-01-15 10:30:00',
      updateTime: '2024-01-30 09:15:00'
    },
    {
      id: '2',
      roleCode: 'MANAGER',
      roleName: '食堂经理',
      description: '负责食堂日常运营管理',
      userCount: 5,
      permissions: ['canteen', 'order', 'finance:statistics'],
      status: 'active',
      createTime: '2024-01-16 14:20:00',
      updateTime: '2024-01-29 16:45:00'
    },
    {
      id: '3',
      roleCode: 'CHEF',
      roleName: '厨师长',
      description: '负责菜品制作和质量管控',
      userCount: 8,
      permissions: ['canteen:dish', 'canteen:meal', 'canteen:nutrition'],
      status: 'active',
      createTime: '2024-01-17 09:45:00',
      updateTime: '2024-01-28 11:20:00'
    },
    {
      id: '4',
      roleCode: 'CASHIER',
      roleName: '收银员',
      description: '负责订单处理和收银',
      userCount: 12,
      permissions: ['order:query', 'order:statistics'],
      status: 'active',
      createTime: '2024-01-18 16:10:00',
      updateTime: '2024-01-30 14:30:00'
    },
    {
      id: '5',
      roleCode: 'ANALYST',
      roleName: '数据分析师',
      description: '负责数据分析和报表生成',
      userCount: 3,
      permissions: ['analytics', 'finance:report'],
      status: 'inactive',
      createTime: '2024-01-19 11:25:00',
      updateTime: '2024-01-30 08:50:00'
    }
  ])

  // 表格列配置
  const columns: ColumnsType<Role> = [
    {
      title: '角色编码',
      dataIndex: 'roleCode',
      key: 'roleCode',
      width: 120,
      align: 'center',
      render: (text: string) => (
        <Tag color="blue" style={{ fontFamily: 'monospace' }}>{text}</Tag>
      )
    },
    {
      title: '角色名称',
      dataIndex: 'roleName',
      key: 'roleName',
      width: 150,
      align: 'center',
      render: (text: string) => (
        <Space size={4}>
          <TeamOutlined style={{ color: '#1890ff' }} />
          <span style={{ fontWeight: 500 }}>{text}</span>
        </Space>
      )
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      width: 200,
      align: 'center',
      ellipsis: true
    },
    {
      title: '用户数量',
      dataIndex: 'userCount',
      key: 'userCount',
      width: 100,
      align: 'center',
      render: (count: number) => (
        <Tag color={count > 10 ? 'red' : count > 5 ? 'orange' : 'green'}>
          {count} 人
        </Tag>
      )
    },
    {
      title: '权限数量',
      key: 'permissionCount',
      width: 100,
      align: 'center',
      render: (_: any, record: Role) => (
        <Tag color="purple">{record.permissions.length} 项</Tag>
      )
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
      title: '操作',
      key: 'action',
      width: 250,
      align: 'center',
      render: (_: any, record: Role) => (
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
            icon={<SettingOutlined />} 
            onClick={() => handlePermissionConfig(record)} 
            size="small"
          >
            权限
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
            title="确定要删除这个角色吗？"
            description="删除后该角色下的用户将失去相应权限"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button 
              type="link" 
              danger 
              icon={<DeleteOutlined />} 
              size="small"
              disabled={record.roleCode === 'ADMIN'}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 筛选后的角色数据
  const filteredRoles = roles.filter(role =>
    role.roleName.toLowerCase().includes(searchText.toLowerCase()) ||
    role.roleCode.toLowerCase().includes(searchText.toLowerCase()) ||
    role.description.toLowerCase().includes(searchText.toLowerCase())
  )

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchText(value)
  }

  // 处理新增角色
  const handleAdd = () => {
    setEditingRole(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑角色
  const handleEdit = (role: Role) => {
    setEditingRole(role)
    form.setFieldsValue(role)
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (role: Role) => {
    setSelectedRole(role)
    setIsDetailModalVisible(true)
  }

  // 处理权限配置
  const handlePermissionConfig = (role: Role) => {
    setSelectedRole(role)
    setCheckedKeys(role.permissions)
    setIsPermissionModalVisible(true)
  }

  // 处理删除角色
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      setRoles(roles.filter(role => role.id !== id))
      message.success('删除角色成功！')
    } catch (error) {
      message.error('删除角色失败！')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingRole) {
        // 编辑角色
        setRoles(roles.map(role => 
          role.id === editingRole.id 
            ? { ...role, ...values, updateTime: formatDate(new Date()) }
            : role
        ))
        message.success('编辑角色成功！')
      } else {
        // 新增角色
        const newRole: Role = {
          id: generateId(),
          ...values,
          userCount: 0,
          permissions: [],
          createTime: formatDate(new Date()),
          updateTime: formatDate(new Date())
        }
        setRoles([...roles, newRole])
        message.success('新增角色成功！')
      }
      
      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      message.error('操作失败，请重试！')
    } finally {
      setLoading(false)
    }
  }

  // 处理权限保存
  const handlePermissionSave = async () => {
    if (!selectedRole) return
    
    setLoading(true)
    try {
      await delay(1000)
      
      setRoles(roles.map(role => 
        role.id === selectedRole.id 
          ? { ...role, permissions: checkedKeys as string[], updateTime: formatDate(new Date()) }
          : role
      ))
      
      setIsPermissionModalVisible(false)
      message.success('权限配置保存成功！')
    } catch (error) {
      message.error('权限配置保存失败！')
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

  // 获取权限名称
  const getPermissionNames = (permissions: string[]) => {
    const permissionMap: Record<string, string> = {
      'system': '系统管理',
      'system:user': '用户管理',
      'system:role': '角色管理',
      'system:permission': '权限管理',
      'system:setting': '系统设置',
      'canteen': '食堂管理',
      'canteen:dish': '菜品管理',
      'canteen:meal': '套餐管理',
      'canteen:nutrition': '营养分析',
      'canteen:inventory': '库存管理',
      'order': '订单管理',
      'order:query': '订单查询',
      'order:statistics': '订单统计',
      'order:refund': '退款管理',
      'finance': '财务管理',
      'finance:statistics': '收支统计',
      'finance:report': '财务报表',
      'finance:settlement': '结算管理',
      'analytics': '数据分析',
      'analytics:sales': '销售分析',
      'analytics:user': '用户分析',
      'analytics:trend': '趋势分析'
    }
    
    return permissions.map(p => permissionMap[p] || p)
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
              placeholder="搜索角色名称、编码或描述..."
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
                新增角色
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
          dataSource={filteredRoles}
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

      {/* 新增/编辑角色模态框 */}
      <Modal
        title={editingRole ? '编辑角色' : '新增角色'}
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
                name="roleCode"
                label="角色编码"
                rules={[
                  { required: true, message: '请输入角色编码！' },
                  { pattern: /^[A-Z_]+$/, message: '角色编码只能包含大写字母和下划线！' }
                ]}
              >
                <Input placeholder="请输入角色编码" disabled={!!editingRole} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="roleName"
                label="角色名称"
                rules={[
                  { required: true, message: '请输入角色名称！' },
                  { min: 2, max: 20, message: '角色名称长度为2-20个字符！' }
                ]}
              >
                <Input placeholder="请输入角色名称" />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            name="description"
            label="角色描述"
            rules={[
              { required: true, message: '请输入角色描述！' },
              { max: 100, message: '角色描述不能超过100个字符！' }
            ]}
          >
            <Input.TextArea 
              placeholder="请输入角色描述" 
              rows={3}
              showCount
              maxLength={100}
            />
          </Form.Item>
          
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态！' }]}
            initialValue="active"
          >
            <Space>
              <Button 
                type={form.getFieldValue('status') === 'active' ? 'primary' : 'default'}
                onClick={() => form.setFieldValue('status', 'active')}
              >
                启用
              </Button>
              <Button 
                type={form.getFieldValue('status') === 'inactive' ? 'primary' : 'default'}
                onClick={() => form.setFieldValue('status', 'inactive')}
              >
                禁用
              </Button>
            </Space>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setIsModalVisible(false)
                form.resetFields()
              }}>
                取消
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {editingRole ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 角色详情模态框 */}
      <Modal
        title="角色详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {selectedRole && (
          <div>
            <Descriptions column={2} bordered>
              <Descriptions.Item label="角色编码">
                <Tag color="blue" style={{ fontFamily: 'monospace' }}>{selectedRole.roleCode}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="角色名称">{selectedRole.roleName}</Descriptions.Item>
              <Descriptions.Item label="用户数量">
                <Tag color={selectedRole.userCount > 10 ? 'red' : selectedRole.userCount > 5 ? 'orange' : 'green'}>
                  {selectedRole.userCount} 人
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={selectedRole.status === 'active' ? 'success' : 'error'}>
                  {selectedRole.status === 'active' ? '启用' : '禁用'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">{selectedRole.createTime}</Descriptions.Item>
              <Descriptions.Item label="更新时间">{selectedRole.updateTime}</Descriptions.Item>
              <Descriptions.Item label="角色描述" span={2}>{selectedRole.description}</Descriptions.Item>
            </Descriptions>
            
            <Divider>权限列表</Divider>
            <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
              {selectedRole.permissions.length > 0 ? (
                <Space wrap>
                  {getPermissionNames(selectedRole.permissions).map((name, index) => (
                    <Tag key={index} color="blue">{name}</Tag>
                  ))}
                </Space>
              ) : (
                <div style={{ textAlign: 'center', color: '#999', padding: '20px' }}>
                  暂无权限配置
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* 权限配置模态框 */}
      <Modal
        title={`配置权限 - ${selectedRole?.roleName}`}
        open={isPermissionModalVisible}
        onCancel={() => setIsPermissionModalVisible(false)}
        onOk={handlePermissionSave}
        confirmLoading={loading}
        width={600}
        okText="保存"
        cancelText="取消"
      >
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <Tree
            checkable
            checkedKeys={checkedKeys}
            onCheck={(checked) => setCheckedKeys(checked as React.Key[])}
            treeData={permissionTreeData}
            defaultExpandAll
          />
        </div>
      </Modal>
    </div>
  )
}

export default RoleManagement