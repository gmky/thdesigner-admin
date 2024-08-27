import {
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  PlusOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';
import {
  Space,
  Tooltip,
  Button,
  Table,
  Modal,
  Flex,
  Image,
  Form,
  Input,
  FormProps,
  Upload,
  message,
  InputRef,
  Tag,
  TableProps,
} from 'antd';
import { useEffect, useRef, useState } from 'react';
import { AuthorDto, CreateAuthorRequest } from '../../../api';
import { fileToBlob } from '../../../utils/file.util';
import { api } from '../../../App';
import { ERROR_COMMON } from '../../../constants/msg.constant';
import { checkAuthError } from '../../../utils/axios.util';

export default function AuthorPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState<any>();
  const [itemDelete, setItemDelete] = useState<any>();
  const [dataAuthor, setDataAuthor] = useState<AuthorDto[]>();
  const [reFetchAuthors, setReFetchAuthors] = useState(0);
  const [avatarUpdate, setAvatarUpdate] = useState<any>(null);

  // for tags
  const [tags, setTags] = useState<string[]>([]);
  const [inputVisible, setInputVisible] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<InputRef>(null);

  const [pagination, setPagination] = useState<any>({
    current: 1,
    pageSize: 10,
  });

  useEffect(() => {
    if (inputVisible) {
      inputRef.current?.focus();
    }
  }, [inputVisible]);

  const [formUpdate] = Form.useForm();

  const getListAuthors = () => {
    api.author
      .getAuthors(pagination.current, pagination.pageSize)
      .then((res) => {
        setDataAuthor(res.data);
        setPagination({
          ...pagination,
          total: res.total,
        });
      });
  };

  useEffect(() => {
    getListAuthors();
  }, [reFetchAuthors]);

  function handleOkUpdate(): void {
    setOpenUpdateModal(false);
  }

  function handleCancelUpdate(): void {
    formUpdate.resetFields();
    setItemUpdate(null);
    setAvatarUpdate(null);
    setOpenUpdateModal(false);
    setTags([]);
  }

  function handleOkDelete(): void {
    api.author
      .deleteAuthors(itemDelete?.id)
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenDeleteModal(false);
      })
      .catch((error) => {
        checkAuthError(error);
        message.error(error?.body?.message || ERROR_COMMON);
      });
  }

  function handleCancelDelete(): void {
    setOpenDeleteModal(false);
  }

  function handleOkCreate(): void {
    setOpenCreateModal(false);
  }

  function handleCancelCreate(): void {
    setOpenCreateModal(false);
    setTags([]);
  }

  const showInput = () => {
    setInputVisible(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputConfirm = () => {
    if (inputValue && tags.indexOf(inputValue) === -1) {
      setTags([...tags, inputValue]);
    }
    setInputVisible(false);
    setInputValue('');
  };

  const columns = [
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      id: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      id: 'email',
    },
    {
      title: 'Chức vụ',
      dataIndex: 'job_title',
      id: 'job_title',
    },
    {
      title: 'Vai trò',
      dataIndex: 'tags',
      id: 'tags',
      render: (tags: string[]) => (tags || []).map((tag) => <Tag>{tag}</Tag>),
    },

    {
      title: 'Avatar',
      dataIndex: 'avatar',
      id: 'avatar',
      render: (avatar: string) => <Image width={40} src={avatar} />,
    },

    {
      title: 'Hành động',
      id: 'id',
      render: (item: any) => (
        <Space>
          <Tooltip title="Cập nhật">
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => {
                setItemUpdate(item);
                setTags(item.tags || []);
                formUpdate.setFieldsValue(item);
                setTimeout(() => {
                  setOpenUpdateModal(true);
                }, 1);
              }}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button
              type="primary"
              icon={<DeleteOutlined />}
              onClick={() => {
                setItemDelete(item);
                setOpenDeleteModal(true);
              }}
              danger
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const onFinish: FormProps<CreateAuthorRequest>['onFinish'] = (
    values: any
  ) => {
    api.author
      .postAuthors({
        ...values,
        'tags[]': tags,
        avatar: fileToBlob(values.avatar?.file?.originFileObj),
      })
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenCreateModal(false);
        setTags([]);
        message.success('Thêm mới thành công');
      })
      .catch((error: any) => {
        checkAuthError(error);
        message.error(error?.body?.message || ERROR_COMMON);
      });
  };

  const onUpdateFinish: FormProps<CreateAuthorRequest>['onFinish'] = async (
    values: any
  ) => {
    const avatar = avatarUpdate ? fileToBlob(avatarUpdate) : null;

    const body = {
      ...itemUpdate,
      ...values,
      tags,
      'tags[]': tags,
      avatar,
    };

    api.author
      .postAuthors1(itemUpdate.id, body)
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenUpdateModal(false);
        setAvatarUpdate(null);
        setItemUpdate(null);
        setTags([]);
        
        formUpdate.resetFields();
        message.success('Cập nhật thành công');
      })
      .catch((error: any) => {
        checkAuthError(error);
        message.error(error?.body?.message || ERROR_COMMON);
      });
  };

  const onFinishFailed: FormProps<CreateAuthorRequest>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
  };

  const handleTableChange: TableProps<any>['onChange'] = (paginationTable) => {
    setPagination(paginationTable);

    setReFetchAuthors(reFetchAuthors + 1);

    // `dataSource` is useless since `pageSize` changed
    if (pagination.pageSize !== paginationTable?.pageSize) {
      setDataAuthor([]);
    }
  };

  return (
    <div>
      {/* modal create */}

      {openCreateModal && (
        <Modal
          open={openCreateModal}
          title="Thêm mới"
          onOk={handleOkCreate}
          onCancel={handleCancelCreate}
          okText="Đồng ý"
          cancelText="Huỷ"
          footer={() => <></>}
        >
          <Form
            name="basic"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item<CreateAuthorRequest>
              label="Họ và tên"
              name="name"
              rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateAuthorRequest>
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Vui lòng nhập email!' }]}
            >
              <Input type="email" />
            </Form.Item>

            <Form.Item<CreateAuthorRequest>
              label="Chức vụ"
              name="job_title"
              rules={[{ required: true, message: 'Vui lòng nhập chức vụ' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateAuthorRequest> label="Vai trò">
              {inputVisible ? (
                <Input
                  ref={inputRef}
                  type="text"
                  size="small"
                  style={{ width: 78 }}
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputConfirm}
                  onPressEnter={handleInputConfirm}
                />
              ) : (
                <Tag onClick={showInput}>
                  <PlusOutlined /> Thêm tag
                </Tag>
              )}

              {tags.map((tag) => (
                <Tag closeIcon={<CloseCircleOutlined />} onClose={console.log}>
                  {tag}
                </Tag>
              ))}
            </Form.Item>

            <Form.Item<CreateAuthorRequest> label="Avatar" name="avatar">
              <Upload listType="picture-card" maxCount={1}>
                <UploadOutlined />
              </Upload>
            </Form.Item>

            <Form.Item wrapperCol={{ offset: 12, span: 24 }}>
              <Button type="primary" htmlType="submit">
                Lưu
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      )}

      {/* modal update */}

      {openUpdateModal && itemUpdate && (
        <Modal
          open={openUpdateModal}
          title="Cập nhật"
          onOk={handleOkUpdate}
          onCancel={handleCancelUpdate}
          okText="Đồng ý"
          cancelText="Huỷ"
          footer={<></>}
        >
          <Form
            name="basic"
            onFinish={onUpdateFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            layout="vertical"
            // initialValues={itemUpdate}
            form={formUpdate}
          >
            <Form.Item<CreateAuthorRequest>
              label="Họ và tên"
              name="name"
              rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateAuthorRequest>
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Vui lòng nhập email!' }]}
            >
              <Input type="email" />
            </Form.Item>

            <Form.Item<CreateAuthorRequest>
              label="Chức vụ"
              name="job_title"
              rules={[{ required: true, message: 'Vui lòng nhập chức vụ!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateAuthorRequest> label="Vai trò">
              {inputVisible ? (
                <Input
                  ref={inputRef}
                  type="text"
                  size="small"
                  style={{ width: 78 }}
                  value={inputValue}
                  onChange={handleInputChange}
                  onBlur={handleInputConfirm}
                  onPressEnter={handleInputConfirm}
                />
              ) : (
                <Tag onClick={showInput}>
                  <PlusOutlined /> Thêm tag
                </Tag>
              )}

              {tags.map((tag) => (
                <Tag
                  closeIcon={<CloseCircleOutlined />}
                  onClose={() => {
                    setTags(tags.filter((t) => t != tag));
                  }}
                >
                  {tag}
                </Tag>
              ))}
            </Form.Item>

            <Form.Item<CreateAuthorRequest> label="Avatar" name="avatar">
              <Space style={{ gap: 2, alignItems: 'flex-start' }}>
                {!avatarUpdate && (
                  <Image src={itemUpdate.avatar} width={101.17} />
                )}
                <Upload
                  onRemove={() => {
                    setAvatarUpdate(null);
                  }}
                  listType="picture-card"
                  maxCount={1}
                  beforeUpload={(file) => {
                    setAvatarUpdate(file);
                    return false;
                  }}
                >
                  <UploadOutlined />
                </Upload>
              </Space>
            </Form.Item>

            <Form.Item wrapperCol={{ offset: 12, span: 24 }}>
              <Button type="primary" htmlType="submit">
                Lưu
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      )}

      {/* modal delete */}
      <Modal
        open={openDeleteModal}
        title="Xác nhận "
        onOk={handleOkDelete}
        onCancel={handleCancelDelete}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Bạn có chắc chắn muốn xoá?</p>
      </Modal>

      <Flex align="flex-end">
        <Button onClick={() => setOpenCreateModal(true)}>Thêm mới</Button>
      </Flex>

      <Table
        dataSource={dataAuthor}
        columns={columns}
        pagination={pagination}
        onChange={handleTableChange}
      />
    </div>
  );
}
