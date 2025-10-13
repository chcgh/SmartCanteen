import React, { useState, useEffect } from 'react'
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
  Descriptions,
  Tree,
  Divider,
  Switch
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SafetyOutlined,
  ReloadOutlined,
  FolderOutlined,
  FileOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import type { DataNode } from 'antd/es/tree'
import { delay, formatDate, generateId } from '../../lib/utils'

interface Permission {
  id: string
  permissionCode: string
  permissionName: string
  parentId: string | null
  type: 'menu' | 'button' | 'api'
  path?: string
  component?: string
  icon?: string
  sort: number
  status: 'active' | 'inactive'
  description: string
  createTime: string
  updateTime: string
}

const PermissionManagement: React.FC = () => {
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null)
  const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null)
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])
  const [form] = Form.useForm()

  // 模拟权限数据
  const [permissions, setPermissions] = useState<Permission[]>([
    // 系统管理
    {
      id: '1',
      permissionCode: 'system',
      permissionName: '系统管理',
      parentId: null,
      type: 'menu',
      path: '/system',
      icon: 'SettingOutlined',
      sort: 1,
      status: 'active',
      description: '系统管理模块',
      createTime: '2024-01-15 10:30:00',
      updateTime: '2024-01-30 09:15:00'
    },
    {
      id: '2',
      permissionCode: 'system:user',
      permissionName: '用户管理',
      parentId: '1',
      type: 'menu',
      path: '/system/user',
      component: 'UserManagement',
      sort: 1,
      status: 'active',
      description: '用户信息管理',
      createTime: '2024-01-15 10:31:00',
      updateTime: '2024-01-30 09:16:00'
    },
    {
      id: '3',
      permissionCode: 'system:user:add',
      permissionName: '新增用户',
      parentId: '2',
      type: 'button',
      sort: 1,
      status: 'active',
      description: '新增用户按钮权限',
      createTime: '2024-01-15 10:32:00',
      updateTime: '2024-01-30 09:17:00'
    },
    {
      id: '4',
      permissionCode: 'system:user:edit',
      permissionName: '编辑用户',
      parentId: '2',
      type: 'button',
      sort: 2,
      status: 'active',
      description: '编辑用户按钮权限',
      createTime: '2024-01-15 10:33:00',
      updateTime: '2024-01-30 09:18:00'
    },
    {
      id: '5',
      permissionCode: 'system:user:delete',
      permissionName: '删除用户',
      parentId: '2',
      type: 'button',
      sort: 3,
      status: 'active',
      description: '删除用户按钮权限',
      createTime: '2024-01-15 10:34:00',
      updateTime: '2024-01-30 09:19:00'
    },
    {
      id: '6',
      permissionCode: 'system:role',
      permissionName: '角色管理',
      parentId: '1',
      type: 'menu',
      path: '/system/role',
      component: 'RoleManagement',
      sort: 2,
      status: 'active',
      description: '角色权限管理',
      createTime: '2024-01-15 10:35:00',
      updateTime: '2024-01-30 09:20:00'
    },
    {
      id: '7',
      permissionCode: 'system:permission',
      permissionName: '权限管理',
      parentId: '1',
      type: 'menu',
      path: '/system/permission',
      component: 'PermissionManagement',
      sort: 3,
      status: 'active',
      description: '权限配置管理',
      createTime: '2024-01-15 10:36:00',
      updateTime: '2024-01-30 09:21:00'
    },
    // 食堂管理
    {
      id: '8',
      permissionCode: 'canteen',
      permissionName: '食堂管理',
      parentId: null,
      type: 'menu',
      path: '/canteen',
      icon: 'ShopOutlined',
      sort: 2,
      status: 'active',
      description: '食堂业务管理',
      createTime: '2024-01-16 14:20:00',
      updateTime: '2024-01-29 16:45:00'
    },
    {
      id: '9',
      permissionCode: 'canteen:dish',
      permissionName: '菜品管理',
      parentId: '8',
      type: 'menu',
      path: '/canteen/dish',
      component: 'DishManagement',
      sort: 1,
      status: 'active',
      description: '菜品信息管理',
      createTime: '2024-01-16 14:21:00',
      updateTime: '2024-01-29 16:46:00'
    },
    {
      id: '10',
      permissionCode: 'canteen:meal',
      permissionName: '套餐管理',
      parentId: '8',
      type: 'menu',
      path: '/canteen/meal',
      component: 'MealManagement',
      sort: 2,
      status: 'active',
      description: '套餐配置管理',
      createTime: '2024-01-16 14:22:00',
      updateTime: '2024-01-29 16:47:00'
    },
    // 订单管理
    {
      id: '11',
      permissionCode: 'order',
      permissionName: '订单管理',
      parentId: null,
      type: 'menu',
      path: '/order',
      icon: 'FileTextOutlined',
      sort: 3,
      status: 'active',
      description: '订单业务管理',
      createTime: '2024-01-17 09:45:00',
      updateTime: '2024-01-28 11:20:00'
    },
    {
      id: '12',
      permissionCode: 'order:query',
      permissionName: '订单查询',
      parentId: '11',
      type: 'menu',
      path: '/order/query',
      component: 'OrderQuery',
      sort: 1,
      status: 'active',
      description: '订单查询功能',
      createTime: '2024-01-17 09:46:00',
      updateTime: '2024-01-28 11:21:00'
    },
    // 财务管理
    {
      id: '13',
      permissionCode: 'finance',
      permissionName: '财务管理',
      parentId: null,
      type: 'menu',
      path: '/finance',
      icon: 'DollarOutlined',
      sort: 4,
      status: 'active',
      description: '财务数据管理',
      createTime: '2024-01-18 16:10:00',
      updateTime: '2024-01-30 14:30:00'
    },
    {
      id: '14',
      permissionCode: 'finance:statistics',
      permissionName: '收支统计',
      parentId: '13',
      type: 'menu',
      path: '/finance/statistics',
      component: 'FinanceStatistics',
      sort: 1,
      status: 'active',
      description: '收支统计报表',
      createTime: '2024-01-18 16:11:00',
      updateTime: '2024-01-30 14:31:00'
    },
    // 数据分析
    {
      id: '15',
      permissionCode: 'analytics',
      permissionName: '数据分析',
      parentId: null,
      type: 'menu',
      path: '/analytics',
      icon: 'BarChartOutlined',
      sort: 5,
      status: 'inactive',
      description: '数据分析模块',
      createTime: '2024-01-19 11:25:00',
      updateTime: '2024-01-30 08:50:00'
    }
  ])

  // 构建树形数据
  const buildTreeData = (permissions: Permission[]): DataNode[] => {
    const tree: DataNode[] = []
    const map = new Map<string, DataNode>()

    // 创建节点映射
    permissions.forEach(permission => {
      const node: DataNode = {
        key: permission.id,
        title: (
          <Space>
            {permission.type === 'menu' && permission.parentId === null && <FolderOutlined />}
            {permission.type === 'menu' && permission.parentId !== null && <FileOutlined />}
            {permission.type === 'button' && <SafetyOutlined />}
            <span>{permission.permissionName}</span>
            <Tag color={permission.type === 'menu' ? 'blue' : permission.type === 'button' ? 'green' : 'orange'}>
              {permission.type === 'menu' ? '菜单' : permission.type === 'button' ? '按钮' : 'API'}
            </Tag>
            <Tag color={permission.status === 'active' ? 'success' : 'error'}>
              {permission.status === 'active' ? '启用' : '禁用'}
            </Tag>
          </Space>
        ),
        children: []
      }
      map.set(permission.id, node)
    })

    // 构建树形结构
    permissions.forEach(permission => {
      const node = map.get(permission.id)!
      if (permission.parentId === null) {
        tree.push(node)
      } else {
        const parent = map.get(permission.parentId)
        if (parent) {
          parent.children!.push(node)
        }
      }
    })

    return tree
  }

  // 初始化展开所有节点
  useEffect(() => {
    const allKeys = permissions.map(permission => permission.id)
    setExpandedKeys(allKeys)
  }, [permissions])

  // 表格列配置
  const columns: ColumnsType<Permission> = [
    {
      title: '权限编码',
      dataIndex: 'permissionCode',
      key: 'permissionCode',
      width: 200,
      align: 'center',
      render: (text: string) => (
        <Tag color="blue" style={{ fontFamily: 'monospace' }}>{text}</Tag>
      )
    },
    {
      title: '权限名称',
      dataIndex: 'permissionName',
      key: 'permissionName',
      width: 150,
      align: 'center',
      render: (text: string, record: Permission) => (
        <Space size={4}>
          {record.type === 'menu' && record.parentId === null && <FolderOutlined style={{ color: '#1890ff' }} />}
          {record.type === 'menu' && record.parentId !== null && <FileOutlined style={{ color: '#52c41a' }} />}
          {record.type === 'button' && <SafetyOutlined style={{ color: '#faad14' }} />}
          <span style={{ fontWeight: 500 }}>{text}</span>
        </Space>
      )
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      align: 'center',
      render: (type: string) => {
        const typeMap = {
          'menu': { color: 'blue', text: '菜单' },
          'button': { color: 'green', text: '按钮' },
          'api': { color: 'orange', text: 'API' }
        }
        const config = typeMap[type as keyof typeof typeMap] || { color: 'default', text: '未知' }
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '路径',
      dataIndex: 'path',
      key: 'path',
      width: 180,
      align: 'center',
      render: (path: string) => path ? (
        <Tag color="purple" style={{ fontFamily: 'monospace' }}>{path}</Tag>
      ) : '-'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort',
      width: 80,
      align: 'center',
      sorter: (a, b) => a.sort - b.sort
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
      width: 200,
      align: 'center',
      render: (_: any, record: Permission) => (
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
            title="确定要删除这个权限吗？"
            description="删除后相关角色将失去此权限"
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

  // 筛选后的权限数据
  const filteredPermissions = permissions.filter(permission =>
    permission.permissionName.toLowerCase().includes(searchText.toLowerCase()) ||
    permission.permissionCode.toLowerCase().includes(searchText.toLowerCase()) ||
    permission.description.toLowerCase().includes(searchText.toLowerCase())
  )

  // 处理搜索
  const handleSearch = (value: string) => {
    setSearchText(value)
  }

  // 处理新增权限
  const handleAdd = () => {
    setEditingPermission(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑权限
  const handleEdit = (permission: Permission) => {
    setEditingPermission(permission)
    form.setFieldsValue(permission)
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (permission: Permission) => {
    setSelectedPermission(permission)
    setIsDetailModalVisible(true)
  }

  // 处理删除权限
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      setPermissions(permissions.filter(permission => permission.id !== id))
      message.success('删除权限成功！')
    } catch (error) {
      message.error('删除权限失败！')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingPermission) {
        // 编辑权限
        setPermissions(permissions.map(permission => 
          permission.id === editingPermission.id 
            ? { ...permission, ...values, updateTime: formatDate(new Date()) }
            : permission
        ))
        message.success('编辑权限成功！')
      } else {
        // 新增权限
        const newPermission: Permission = {
          id: generateId(),
          ...values,
          createTime: formatDate(new Date()),
          updateTime: formatDate(new Date())
        }
        setPermissions([...permissions, newPermission])
        message.success('新增权限成功！')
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

  // 获取父级权限选项
  const getParentOptions = () => {
    return permissions
      .filter(p => p.type === 'menu')
      .map(p => ({
        label: p.permissionName,
        value: p.id
      }))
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
              placeholder="搜索权限名称、编码或描述..."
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
                新增权限
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={16}>
        {/* 权限树 */}
        <Col span={8}>
          <Card 
            title="权限树"
            style={{ 
              background: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 4px rgba(0,21,41,.08)',
              border: '1px solid #f0f0f0',
              height: '680px'
            }}
            styles={{ body: { height: '600px', overflowY: 'auto', padding: '16px' } }}
          >
            <Tree
              treeData={buildTreeData(permissions)}
              expandedKeys={expandedKeys}
              onExpand={setExpandedKeys}
              defaultExpandAll
              showLine
              showIcon={false}
            />
          </Card>
        </Col>

        {/* 权限列表 */}
        <Col span={16}>
          <Card 
            title="权限列表"
            style={{ 
              background: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 4px rgba(0,21,41,.08)',
              border: '1px solid #f0f0f0',
              height: '680px'
            }}
          >
            <Table
              columns={columns}
              dataSource={filteredPermissions}
              rowKey="id"
              loading={loading}
              pagination={{
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
                defaultPageSize: 10,
                pageSizeOptions: ['10', '20', '50', '100']
              }}
              scroll={{ x: 'max-content', y: 600 }}
              size="small"
            />
          </Card>
        </Col>
      </Row>

      {/* 新增/编辑权限模态框 */}
      <Modal
        title={editingPermission ? '编辑权限' : '新增权限'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        width={700}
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
                name="permissionCode"
                label="权限编码"
                rules={[
                  { required: true, message: '请输入权限编码！' },
                  { pattern: /^[a-z:]+$/, message: '权限编码只能包含小写字母和冒号！' }
                ]}
              >
                <Input placeholder="请输入权限编码" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="permissionName"
                label="权限名称"
                rules={[
                  { required: true, message: '请输入权限名称！' },
                  { min: 2, max: 20, message: '权限名称长度为2-20个字符！' }
                ]}
              >
                <Input placeholder="请输入权限名称" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="type"
                label="权限类型"
                rules={[{ required: true, message: '请选择权限类型！' }]}
              >
                <Select placeholder="请选择权限类型">
                  <Select.Option value="menu">菜单</Select.Option>
                  <Select.Option value="button">按钮</Select.Option>
                  <Select.Option value="api">API</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="parentId"
                label="父级权限"
              >
                <Select placeholder="请选择父级权限" allowClear>
                  {getParentOptions().map(option => (
                    <Select.Option key={option.value} value={option.value}>
                      {option.label}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="path"
                label="路径"
              >
                <Input placeholder="请输入路径" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="component"
                label="组件"
              >
                <Input placeholder="请输入组件名称" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="icon"
                label="图标"
              >
                <Input placeholder="请输入图标名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="sort"
                label="排序"
                rules={[{ required: true, message: '请输入排序值！' }]}
                initialValue={1}
              >
                <Input type="number" placeholder="请输入排序值" min={1} />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item
            name="description"
            label="权限描述"
            rules={[
              { required: true, message: '请输入权限描述！' },
              { max: 100, message: '权限描述不能超过100个字符！' }
            ]}
          >
            <Input.TextArea 
              placeholder="请输入权限描述" 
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
              <Switch 
                checked={form.getFieldValue('status') === 'active'}
                onChange={(checked) => form.setFieldValue('status', checked ? 'active' : 'inactive')}
                checkedChildren="启用"
                unCheckedChildren="禁用"
              />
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
                {editingPermission ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 权限详情模态框 */}
      <Modal
        title="权限详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {selectedPermission && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="权限编码">
              <Tag color="blue" style={{ fontFamily: 'monospace' }}>{selectedPermission.permissionCode}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="权限名称">{selectedPermission.permissionName}</Descriptions.Item>
            <Descriptions.Item label="权限类型">
              <Tag color={selectedPermission.type === 'menu' ? 'blue' : selectedPermission.type === 'button' ? 'green' : 'orange'}>
                {selectedPermission.type === 'menu' ? '菜单' : selectedPermission.type === 'button' ? '按钮' : 'API'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="状态">
              <Tag color={selectedPermission.status === 'active' ? 'success' : 'error'}>
                {selectedPermission.status === 'active' ? '启用' : '禁用'}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="路径">{selectedPermission.path || '-'}</Descriptions.Item>
            <Descriptions.Item label="组件">{selectedPermission.component || '-'}</Descriptions.Item>
            <Descriptions.Item label="图标">{selectedPermission.icon || '-'}</Descriptions.Item>
            <Descriptions.Item label="排序">{selectedPermission.sort}</Descriptions.Item>
            <Descriptions.Item label="创建时间">{selectedPermission.createTime}</Descriptions.Item>
            <Descriptions.Item label="更新时间">{selectedPermission.updateTime}</Descriptions.Item>
            <Descriptions.Item label="权限描述" span={2}>{selectedPermission.description}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default PermissionManagement