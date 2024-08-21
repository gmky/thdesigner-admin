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
  Image,
  Input,
  message,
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
  const [itemUpdate, setItemUpdate] = useState<any>();
  const [description, setDescription] = useState('');
  const [dataProducts, setDataProducts] = useState<ProductPageResponse>();
  const [dataAuthors, setDataAuthors] = useState<AuthorPageResponse>();

  console.log(description);
  console.log(Option);
  console.log(fileToBlob);
  console.log(dataProducts);
  console.log(setDataProducts);
  console.log(dataAuthors);
  console.log(dataProducts);

  const geAllProducts = () => {
    api.product.getProducts().then((res) => {
      setDataProducts(res);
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
    debugger;
    api.product
      .deleteProducts(itemUpdate?.id)
      .then(() => {
        setOpenDeleteModal(false);
        geAllProducts();
      })
      .catch((error) => {
        message.error(error.message);
      });
  }

  function handleCancelDelete(): void {
    setOpenDeleteModal(false);
  }

  const columns = [
    {
      title: 'Tên dự án',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Thumbnail',
      dataIndex: 'thumbnail',
      render: (thumbnail: string) => <Image width={40} src={thumbnail} />,
    },
    {
      title: 'Banner',
      dataIndex: 'banner',
      key: 'banner',
      render: (banner: string) => <Image width={40} src={banner} />,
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
                setItemUpdate(item);
                setOpenDeleteModal(true);
              }}
              danger
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    console.log({ values });
    const { banner, thumbnail, gallery, ...rest } = values;
    console.log({ rest });

    const abc = gallery
      .map((item: any) => {
        const { first, second } = item || {};
        let file: any[] = [];

        const hasOriginFileObj = (dataPosition: any) => {
          if (dataPosition?.fileList?.length > 0) {
            return true;
          }
          return false;
        };

        const getOriginFileObj = (dataPosition: any) => {
          return dataPosition?.file?.originFileObj;
        };

        if (hasOriginFileObj(first)) {
          file = [getOriginFileObj(first)];
        }

        if (hasOriginFileObj(second)) {
          file = [...file, getOriginFileObj(second)];
        }

        return file;
      })
      .map((files: any) => {
        return api.imageSet.postImageSet({
          images: files.map((file: any) => fileToBlob(file)),
        });
      });

    try {
      const imageSetObject = await Promise.all(abc);

      const buildBodyCreate = () => {
        const image_set = imageSetObject.map((item) => item.id).flat();
        console.log({ image_set });

        return {
          ...rest,
          thumbnail: fileToBlob(thumbnail[0]?.originFileObj),
          banner: fileToBlob(banner[0]?.originFileObj),
          description,
          'image_set[]': image_set,
          published: 1,
        };
      };
      console.log(buildBodyCreate());

      await api.product.postProducts(buildBodyCreate());
      message.success('Thêm mới sản phẩm thành công');
      geAllProducts();
      setOpenCreateModal(false);
    } catch (error: any) {
      message.error(error.message);
    }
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

            <Form.Item<CreateProductRequest>
              label="Tác giả"
              name="author_id"
              // rules={[{ required: true, message: 'Vui lòng chọn tác giả!' }]}
            >
              <Select placeholder="Chọn tác giả">
                {dataAuthors?.data?.map((author) => (
                  <Option value={author.id}>
                    {author.name}({author.email})
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item label="Mô tả">
              <MyCkEditor initialData={''} setData={setDescription} />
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
        onOk={handleOkDelete}
        onCancel={handleCancelDelete}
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

      <Table dataSource={dataProducts?.data} columns={columns} />
    </div>
  );
}
