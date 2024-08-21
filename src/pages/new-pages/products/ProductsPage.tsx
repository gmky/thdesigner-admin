import {
  DeleteOutlined,
  EditOutlined,
  MinusCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Button,
  Divider,
  Flex,
  Form,
  FormProps,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tooltip,
  Upload,
} from 'antd';
import { useEffect, useState } from 'react';
import {
  AuthorPageResponse,
  CreateProductRequest,
  ProductPageResponse,
} from '../../../api';
import MyCkEditor from '../../../components/editor/MyCkEditor';
import { api } from '../../../App';
import { fileToBlob } from '../../../utils/file';

const { Option } = Select;

export default function ProductsPage() {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [itemUpdate, setItemUpdate] = useState(null);
  const [desciption, setDesciption] = useState('');
  const [dataProducts, setDataProducts] = useState<ProductPageResponse>();
  const [dataAuthors, setDataAuthors] = useState<AuthorPageResponse>();

  console.log(desciption);
  console.log(Option);
  console.log(fileToBlob);
  console.log(dataProducts);
  console.log(setDataProducts);
  console.log(dataAuthors);
  console.log(dataProducts);

  const geAllProducts = () => {
    api.product.getProducts().then((res) => {
      console.log({ res });
    });
  };

  const getAllAuthors = () => {
    api.author.getAuthors().then((res) => {
      setDataAuthors(res);
    });
  };

  useEffect(() => {
    geAllProducts();
    getAllAuthors();
  }, []);

  function handleOkCreate(): void {
    setOpenCreateModal(false);
  }

  function handleCancelCreate(): void {
    setOpenCreateModal(false);
  }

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

  const dataSource = [
    {
      key: '1',
      name: 'Mike',
      age: 32,
      address: '10 Downing Street',
    },
    {
      key: '2',
      name: 'John',
      age: 42,
      address: '10 Downing Street',
    },
  ];

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },

    {
      title: 'Hành động',
      key: 'id',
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

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = (values) => {
    console.log({ values });

    // const { gallery, thumbnail, banner } = values || {};

    // api.imageSet.postImageSet({ images: fileToBlob() })

    // Promise.all([promise1, promise2, promise3]).then((values) => {
    //   console.log(values);
    // });

    // api.product.postProducts({ ...values, thumbnail: fileToBlob(thumbnail), banner: fileToBlob(banner) }).then(() => {
    //   geAllProducts();
    // }).catch(error => {

    //   message.error(error.message)
    // })
  };

  const onFinishFailed: FormProps<CreateProductRequest>['onFinishFailed'] = (
    errorInfo
  ) => {
    console.log('Failed:', errorInfo);
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  // const beforeUpload = (file: any) => {
  //   const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
  //   if (!isJpgOrPng) {
  //     message.error('You can only upload JPG/PNG file!');
  //   }
  //   const isLt2M = file.size / 1024 / 1024 < 2;
  //   if (!isLt2M) {
  //     message.error('Image must smaller than 2MB!');
  //   }
  //   return isJpgOrPng && isLt2M;
  // };

  const [form] = Form.useForm();

  return (
    <div>
      {/* modal create */}

      {openCreateModal && (
        <Modal
          open={openCreateModal}
          title="Thêm mới"
          onOk={handleOkCreate}
          onCancel={handleCancelCreate}
          footer={() => <></>}
          okText="Đồng ý"
          cancelText="Huỷ"
          style={{
            minWidth: '70vw',
          }}
        >
          <Form
            name="basic"
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
            form={form}
          >
            <Form.Item<CreateProductRequest>
              label="Tên dự án"
              name="name"
              rules={[{ required: true, message: 'Vui lòng nhập tên dự án!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item<CreateProductRequest>
              label="Link"
              name="external_link"
              // rules={[{ required: true, message: 'Please input your name!' }]}
            >
              <Input />
            </Form.Item>

            {/* <Form.Item<CreateProductRequest>
            label="Tác giả"
            name="author_id"
          // rules={[{ required: true, message: 'Vui lòng chọn tác giả!' }]}
          >
            <Select placeholder="Chọn tác giả">
              {
                dataAuthors?.data?.map(author =>
                  <Option value={author.id}>{author.name}({author.email})</Option>
                )
              }
            </Select>
          </Form.Item> */}

            <Form.Item label="Mô tả">
              <MyCkEditor initialData={''} setData={setDesciption} />
              {/* {parse(desciption)} */}
            </Form.Item>

            <Form.Item
              label="Banner"
              name="banner"
              valuePropName="banner"
              getValueFromEvent={normFile}
            >
              <Upload listType="picture-card" name="banner" maxCount={1}>
                <button style={{ border: 0, background: 'none' }} type="button">
                  <PlusOutlined />
                </button>
              </Upload>
            </Form.Item>

            <Form.Item
              label="Thumbnail"
              name={'thumbnail'}
              valuePropName="thumbnail"
              getValueFromEvent={normFile}
            >
              <Upload listType="picture-card" name="thumbnail" maxCount={1}>
                <button style={{ border: 0, background: 'none' }} type="button">
                  <PlusOutlined />
                </button>
              </Upload>
            </Form.Item>

            <div>Gallery</div>
            <Form.List name="gallery">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      style={{ display: 'flex', marginBottom: 8 }}
                      align="baseline"
                    >
                      <Form.Item {...restField} name={[name, 'first']}>
                        <Upload listType="picture-card" maxCount={1}>
                          <button
                            style={{ border: 0, background: 'none' }}
                            type="button"
                          >
                            <PlusOutlined />
                          </button>
                        </Upload>
                      </Form.Item>
                      <Form.Item {...restField} name={[name, 'second']}>
                        <Upload listType="picture-card" maxCount={1}>
                          <button
                            style={{ border: 0, background: 'none' }}
                            type="button"
                          >
                            <PlusOutlined />
                          </button>
                        </Upload>
                      </Form.Item>
                      <MinusCircleOutlined onClick={() => remove(name)} />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Thêm dòng
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>

            {/* action */}
            <Form.Item>
              <Space style={{ justifyContent: 'center' }}>
                <Button
                  type="default"
                  htmlType="button"
                  onClick={() => {
                    setOpenCreateModal(false);
                  }}
                >
                  Huỷ
                </Button>
                <Button type="primary" htmlType="submit">
                  Đồng ý
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Modal>
      )}

      {/* modal update */}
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

      {/* modal delete */}
      <Modal
        open={openDeleteModal}
        title="Xác nhận"
        onOk={handleCancelDelete}
        onCancel={handleOkDelete}
        okText="Đồng ý"
        cancelText="Huỷ"
      >
        <p>Bạn có chắc chắn muốn xoá?</p>
      </Modal>

      <Flex align="flex-end">
        <Button
          onClick={() => {
            form.resetFields();
            setOpenCreateModal(true);
          }}
        >
          Thêm mới
        </Button>
      </Flex>

      <Divider />

      {/* show all product */}

      <Table dataSource={dataSource} columns={columns} />
    </div>
  );
}
