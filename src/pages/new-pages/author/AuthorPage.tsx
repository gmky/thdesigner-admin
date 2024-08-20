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
import { ApiClient, AuthorDto, CreateAuthorRequest } from '../../../api';
import { fileToBlob } from '../../../utils/file';

export default function AuthorPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState(null);
  const [dataAuthor, setDataAuthor] = useState<AuthorDto[]>();
  const [reFetchAuthors, setReFetchAuthors] = useState(0);

  const api = new ApiClient({
    TOKEN:
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2FwaS4xMGFyY2h2aXouY29tL2FwaS9hdXRoL2xvZ2luIiwiaWF0IjoxNzI0MTc3NTY2LCJleHAiOjE3MjQxODExNjYsIm5iZiI6MTcyNDE3NzU2NiwianRpIjoiV0RuVlQxRldPdVNUSVpyVyIsInN1YiI6IjEiLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3In0.qOhn1opGyIl1FWz7sYn1pqvsK17kl9Ilu5zJwxBtoKE',
  });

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
    setOpenUpdateModal(false);
  }

  function handleOkDelete(): void {
    setOpenDeleteModal(false);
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
                console.log(itemUpdate);

                setOpenUpdateModal(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Xoá">
            <Button
              type="primary"
              icon={<DeleteOutlined />}
              onClick={() => {
                setOpenDeleteModal(true);
              }}
              danger
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const onFinish: FormProps<CreateAuthorRequest>['onFinish'] = (values) => {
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
              rules={[{ required: true, message: 'Please input your name!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateAuthorRequest>
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }]}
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
        >
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
          <p>Some contents...</p>
        </Modal>
      )}

      {/* modal delete */}
      <Modal
        open={openDeleteModal}
        title="Xác nhận "
        onOk={handleCancelDelete}
        onCancel={handleOkDelete}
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
