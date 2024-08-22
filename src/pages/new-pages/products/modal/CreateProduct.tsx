import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import {
  Modal,
  Input,
  Select,
  Upload,
  Space,
  Button,
  Form,
  message,
  FormProps,
} from 'antd';
import { CreateProductRequest } from '../../../../api';
import MyCkEditor from '../../../../components/editor/MyCkEditor';
import { useState } from 'react';
import { api } from '../../../../App';
import { fileToBlob } from '../../../../utils/file';

const { Option } = Select;

export default function CreateProduct({
  openCreateModal,
  setOpenCreateModal,
  geAllProducts,
  dataAuthors,
  handleOkCreate,
  handleCancelCreate,
}: any) {
  const [description, setDescription] = useState('');

  const [form] = Form.useForm();

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    const { banner, thumbnail, gallery, ...rest } = values;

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
          'images[]': files.map((file: any) => fileToBlob(file)),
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

  return (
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
            {dataAuthors?.data?.map((author: any) => (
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
  );
}
