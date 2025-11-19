import React, { useCallback, useState } from 'react'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
} from 'reactflow'
import { Button, Input, Select, Modal, message } from 'antd'
import { PlusOutlined, PlayCircleFilled, ClockCircleOutlined, FileAddOutlined, SyncOutlined, PictureOutlined } from '@ant-design/icons'
import 'reactflow/dist/style.css'
import './App.css'

const { TextArea } = Input

// 可用的 AI 模型列表
const availableModels = {
  text: [
    { id: 'gpt4o-mini', name: 'GPT-4o Mini', color: '#722ed1' },
    { id: 'gpt4', name: 'GPT-4', color: '#1890ff' },
    { id: 'claude', name: 'Claude 3', color: '#52c41a' },
    { id: 'gemini', name: 'Gemini Pro', color: '#faad14' },
  ],
  image: [
    { id: 'hailuo', name: 'Hailuo Image 01', color: '#eb2f96' },
    { id: 'midjourney', name: 'Midjourney', color: '#13c2c2' },
    { id: 'dalle', name: 'DALL-E 3', color: '#722ed1' },
    { id: 'stable', name: 'Stable Diffusion', color: '#fa8c16' },
  ],
}

// 自定义节点组件 - Text to Text
const TextToTextNode = ({ data, id }) => {
  const [instruction, setInstruction] = useState(data.instruction || '')
  const [models, setModels] = useState(data.models || [availableModels.text[0]])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleAddModel = () => {
    setIsModalOpen(true)
  }

  const handleSelectModel = (model) => {
    if (models.find(m => m.id === model.id)) {
      message.warning('该模型已添加')
      return
    }
    setModels([...models, model])
    setIsModalOpen(false)
    message.success(`已添加 ${model.name}`)
  }

  const handleRemoveModel = (modelId) => {
    if (models.length <= 1) {
      message.warning('至少保留一个模型')
      return
    }
    setModels(models.filter(m => m.id !== modelId))
  }

  const handlePlay = () => {
    setIsPlaying(true)
    message.info('开始执行 Text to Text 任务...')
    setTimeout(() => {
      setIsPlaying(false)
      message.success('任务执行完成！')
    }, 2000)
  }

  const handleAddPDF = () => {
    message.info('PDF 上传功能')
  }

  return (
    <>
      <div className="custom-node green">
        <Handle type="target" position={Position.Left} id="text-in" />
        
        <div className="node-header">
          <div className="node-title">
            <SyncOutlined spin={isPlaying} />
            <span>Text to Text</span>
            <div className="node-duration">
              <ClockCircleOutlined style={{ fontSize: '12px' }} />
              <span>5s</span>
            </div>
          </div>
          <button 
            className="play-button" 
            onClick={handlePlay}
            disabled={isPlaying}
            style={{ opacity: isPlaying ? 0.6 : 1 }}
          >
            <PlayCircleFilled style={{ fontSize: '16px' }} />
          </button>
        </div>
        
        <div className="node-body">
          <div className="node-section">
            <div className="section-label">
              <span>Creative Instruction *</span>
              <button className="add-pdf-btn" onClick={handleAddPDF}>
                <FileAddOutlined style={{ fontSize: '12px' }} />
                <span>Add PDF</span>
              </button>
            </div>
            <TextArea
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="Describe the story, or idea you want to explore"
              rows={3}
              style={{ fontSize: '12px' }}
            />
          </div>
          
          <div className="node-section">
            <div className="section-label">
              <span>Choose AI Model(s) *</span>
            </div>
            <div className="model-tags">
              <Button
                type="dashed"
                size="small"
                icon={<PlusOutlined />}
                style={{ borderRadius: '16px' }}
                onClick={handleAddModel}
              >
                Add models
              </Button>
              {models.map((model) => (
                <div key={model.id} className="model-tag">
                  <div className="tag-icon" style={{ background: model.color }}></div>
                  <span>{model.name}</span>
                  <button 
                    className="remove-btn" 
                    onClick={() => handleRemoveModel(model.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <Handle type="source" position={Position.Right} id="text-out" />
      </div>

      <Modal
        title="选择 AI 模型"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={400}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableModels.text.map((model) => (
            <Button
              key={model.id}
              onClick={() => handleSelectModel(model)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'flex-start',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: model.color,
                }}
              />
              <span>{model.name}</span>
            </Button>
          ))}
        </div>
      </Modal>
    </>
  )
}

// 自定义节点组件 - Text to Image
const TextToImageNode = ({ data, id }) => {
  const [instruction, setInstruction] = useState(data.instruction || '')
  const [aspectRatio, setAspectRatio] = useState(data.aspectRatio || '16:9')
  const [models, setModels] = useState(data.models || [availableModels.image[0]])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleAddModel = () => {
    setIsModalOpen(true)
  }

  const handleSelectModel = (model) => {
    if (models.find(m => m.id === model.id)) {
      message.warning('该模型已添加')
      return
    }
    setModels([...models, model])
    setIsModalOpen(false)
    message.success(`已添加 ${model.name}`)
  }

  const handleRemoveModel = (modelId) => {
    if (models.length <= 1) {
      message.warning('至少保留一个模型')
      return
    }
    setModels(models.filter(m => m.id !== modelId))
  }

  const handlePlay = () => {
    setIsPlaying(true)
    message.info('开始生成图片...')
    setTimeout(() => {
      setIsPlaying(false)
      message.success('图片生成完成！')
    }, 3000)
  }

  return (
    <>
      <div className="custom-node blue">
        <Handle type="target" position={Position.Left} id="text-in" className="blue" />
        
        <div className="node-header">
          <div className="node-title">
            <PictureOutlined spin={isPlaying} />
            <span>Text to Image</span>
            <div className="node-duration">
              <ClockCircleOutlined style={{ fontSize: '12px' }} />
              <span>5s-30s</span>
            </div>
          </div>
          <button 
            className="play-button blue" 
            onClick={handlePlay}
            disabled={isPlaying}
            style={{ opacity: isPlaying ? 0.6 : 1 }}
          >
            <PlayCircleFilled style={{ fontSize: '16px' }} />
          </button>
        </div>
        
        <div className="node-body">
          <div className="node-section">
            <div className="section-label">
              <span>Creative Instruction *</span>
            </div>
            <TextArea
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="Describe the image subjects and styles"
              rows={3}
              style={{ fontSize: '12px' }}
            />
          </div>
          
          <div className="node-section">
            <div className="section-label">
              <span>Aspect Ratio</span>
            </div>
            <Select
              value={aspectRatio}
              onChange={setAspectRatio}
              style={{ width: '100%' }}
              options={[
                { value: '16:9', label: '16:9' },
                { value: '4:3', label: '4:3' },
                { value: '1:1', label: '1:1' },
                { value: '9:16', label: '9:16' },
              ]}
            />
          </div>
          
          <div className="node-section">
            <div className="section-label">
              <span>Choose AI Model(s) *</span>
            </div>
            <div className="model-tags">
              <Button
                type="dashed"
                size="small"
                icon={<PlusOutlined />}
                style={{ borderRadius: '16px' }}
                onClick={handleAddModel}
              >
                Add models
              </Button>
              {models.map((model) => (
                <div key={model.id} className="model-tag">
                  <div className="tag-icon" style={{ background: model.color }}></div>
                  <span>{model.name}</span>
                  <button 
                    className="remove-btn" 
                    onClick={() => handleRemoveModel(model.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <Handle type="source" position={Position.Right} id="image-out" className="blue" />
      </div>

      <Modal
        title="选择 AI 模型"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={400}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableModels.image.map((model) => (
            <Button
              key={model.id}
              onClick={() => handleSelectModel(model)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                justifyContent: 'flex-start',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: model.color,
                }}
              />
              <span>{model.name}</span>
            </Button>
          ))}
        </div>
      </Modal>
    </>
  )
}

// 注册自定义节点类型
const nodeTypes = {
  textToText: TextToTextNode,
  textToImage: TextToImageNode,
}

// 初始节点
const initialNodes = [
  {
    id: '1',
    type: 'textToText',
    position: { x: 100, y: 100 },
    data: { label: 'Text to Text' },
  },
  {
    id: '2',
    type: 'textToImage',
    position: { x: 500, y: 100 },
    data: { label: 'Text to Image' },
  },
]

// 初始连接线
const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    sourceHandle: 'text-out',
    targetHandle: 'text-in',
    animated: true,
    style: { stroke: '#b1b1b7' },
  },
]

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [nodeId, setNodeId] = useState(3) // 用于生成唯一节点 ID

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  // 添加 Text to Text 节点
  const addTextToTextNode = useCallback(() => {
    const newNode = {
      id: `${nodeId}`,
      type: 'textToText',
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 300 + 100,
      },
      data: { label: 'Text to Text' },
    }
    setNodes((nds) => [...nds, newNode])
    setNodeId((id) => id + 1)
    message.success('已添加 Text to Text 节点')
  }, [nodeId, setNodes])

  // 添加 Text to Image 节点
  const addTextToImageNode = useCallback(() => {
    const newNode = {
      id: `${nodeId}`,
      type: 'textToImage',
      position: {
        x: Math.random() * 400 + 100,
        y: Math.random() * 300 + 100,
      },
      data: { label: 'Text to Image' },
    }
    setNodes((nds) => [...nds, newNode])
    setNodeId((id) => id + 1)
    message.success('已添加 Text to Image 节点')
  }, [nodeId, setNodes])

  // 删除选中的节点
  const deleteSelectedNodes = useCallback(() => {
    setNodes((nds) => nds.filter((node) => !node.selected))
    setEdges((eds) => eds.filter((edge) => {
      const sourceNode = nodes.find(n => n.id === edge.source)
      const targetNode = nodes.find(n => n.id === edge.target)
      return !(sourceNode?.selected || targetNode?.selected)
    }))
    message.info('已删除选中的节点')
  }, [setNodes, setEdges, nodes])

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* 工具栏 */}
      <div className="toolbar">
        <Button
          type="primary"
          icon={<SyncOutlined />}
          onClick={addTextToTextNode}
          style={{ background: '#52c41a', borderColor: '#52c41a' }}
        >
          添加 Text to Text
        </Button>
        <Button
          type="primary"
          icon={<PictureOutlined />}
          onClick={addTextToImageNode}
        >
          添加 Text to Image
        </Button>
        <div className="toolbar-divider"></div>
        <Button
          danger
          icon={<span>🗑️</span>}
          onClick={deleteSelectedNodes}
        >
          删除选中
        </Button>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Controls />
        <MiniMap />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  )
}

export default App
