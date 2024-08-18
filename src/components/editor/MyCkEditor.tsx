import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
  ClassicEditor,
  Bold,
  Essentials,
  Italic,
  Mention,
  Paragraph,
  Undo,
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';

function MyCkEditor({ initialData, setData }: any) {
  const handleChange = (e: any, editor: any) => {
    console.log(e);
    setData(editor.getData());
  };

  return (
    <CKEditor
      editor={ClassicEditor}
      config={{
        toolbar: {
          items: ['undo', 'redo', '|', 'bold', 'italic'],
        },

        plugins: [Bold, Essentials, Italic, Mention, Paragraph, Undo],
        initialData,
      }}
      onChange={(e, editor) => handleChange(e, editor)}
    />
  );
}

export default MyCkEditor;
