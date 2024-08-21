import {
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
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
} from 'antd';
import { useEffect, useState } from 'react';
import { AuthorDto, CreateAuthorRequest } from '../../../api';
import { fileToBlob, urlToBlob } from '../../../utils/file';
import { api } from '../../../App';

export default function AuthorPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState<any>();
  const [itemDelete, setItemDelete] = useState<any>();
  const [dataAuthor, setDataAuthor] = useState<AuthorDto[]>();
  const [reFetchAuthors, setReFetchAuthors] = useState(0);
  const [avatarUpdate, setAvatarUpdate] = useState<any>(null);

  const [formUpdate] = Form.useForm();

  const getListAuthors = () => {
    api.author.getAuthors().then((res) => {
      setDataAuthor(res.data);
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
    setAvatarUpdate(null);
    setOpenUpdateModal(false);
  }

  function handleOkDelete(): void {
    api.author
      .deleteAuthors(itemDelete?.id)
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenDeleteModal(false);
      })
      .catch((error) => {
        message.error(error.message);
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
  }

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
                setTimeout(() => {
                  setOpenUpdateModal(true);
                });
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
        avatar: fileToBlob(values.avatar?.file?.originFileObj),
      })
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenCreateModal(false);
        message.success('Thêm mới thành công');
      })
      .catch((error: any) => {
        message.error(error.message);
      });
  };

  const onUpdateFinish: FormProps<CreateAuthorRequest>['onFinish'] = async (
    values: any
  ) => {
    const avatar = avatarUpdate
      ? fileToBlob(avatarUpdate)
      : await urlToBlob(itemUpdate.avatar);

    api.author
      .putAuthors(itemUpdate.id, {
        ...itemUpdate,
        ...values,
        avatar,
      })
      .then(() => {
        setReFetchAuthors(reFetchAuthors + 1);
        setOpenUpdateModal(false);
        setAvatarUpdate(null);
        message.success('Cập nhật thành công');
      })
      .catch((error: any) => {
        message.error(error.message);
      });
  };

  const onFinishFailed: FormProps<CreateAuthorRequest>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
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

      {openUpdateModal && (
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
            initialValues={itemUpdate}
            form={formUpdate}
          >
            {/* <pre>{JSON.stringify(itemUpdate)}</pre> */}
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

            {/* <pre>{JSON.stringify(avatar)}</pre> */}

            <Form.Item<CreateAuthorRequest> label="Avatar" name="avatar">
              <Space style={{ gap: 1 }}>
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

      <Table dataSource={dataAuthor} columns={columns} />
    </div>
  );
}
