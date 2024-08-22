import { PlusOutlined, MinusCircleOutlined } from '@ant-design/icons';
import {
  Button,
  Form,
  FormProps,
  Input,
  Modal,
  Select,
  Space,
  Upload,
} from 'antd';
import { CreateProductRequest } from '../../../../api';
import MyCkEditor from '../../../../components/editor/MyCkEditor';
import { useState } from 'react';

const { Option } = Select;

export default function UpdateProduct({
  openUpdateModal,
  handleOkUpdate,
  handleCancelUpdate,
  dataAuthors,
  setOpenUpdateModal,
}: any) {
  const [form] = Form.useForm();
  const [description, setDescription] = useState('');
  console.log({ description });

  const onFinish: FormProps<CreateProductRequest>['onFinish'] = async (
    values: any
  ) => {
    console.log({ values });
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

  return (
    <Modal
      open={openUpdateModal}
      title="Cập nhật"
      onOk={handleOkUpdate}
      onCancel={handleCancelUpdate}
      okText="Đồng ý"
      cancelText="Huỷ"
      footer={<></>}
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
                setOpenUpdateModal(false);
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
