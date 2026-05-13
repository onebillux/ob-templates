import { Editor } from '@tinymce/tinymce-react';
import { useState } from 'react';
import './textEditorStyles.scss';

export const addObject = (editorRef, htmlValue) => {
  if (editorRef && editorRef.current) {
    editorRef.current.execCommand('insertHTML', false, htmlValue);
  }
};
// refer https://www.tiny.cloud/docs/demo/full-featured/ for tinymce full featured non premium
const toolbarOptions = `undo redo | bold italic underline strikethrough | code | forecolor backcolor removeformat  | fontselect fontsizeselect formatselect | alignleft aligncenter alignright alignjustify | outdent indent |  numlist bullist | pagebreak | charmap emoticons | fullscreen  preview save print | insertfile image media template link anchor codesample | ltr rtl`;

const pluginOptions = [
  'print',
  'preview',
  // 'paste',
  'importcss',
  'searchreplace',
  'autolink',
  'autosave',
  'save',
  'directionality',
  'code',
  'visualblocks',
  'visualchars',
  'fullscreen',
  'image',
  'link',
  'media',
  'template',
  'codesample',
  'table',
  'charmap',
  // 'hr',
  'pagebreak',
  'nonbreaking',
  'anchor',
  // 'toc',
  'insertdatetime',
  'advlist',
  'lists',
  'wordcount',
  'image',
  // 'textpattern',
  // 'noneditable',
  // 'help',
  'charmap',
  'quickbars',
  'emoticons',
];

const menubarTools = 'file edit view insert format tools table help';
const quickbarsTools =
  'bold italic | quicklink h2 h3 blockquote quickimage quicktable';
const contextMenuBarTools = 'link image imagetools table';
function RichTextEditor({
  editorRef,
  defaultContent,
  plugins = pluginOptions,
  handleOnBlur,
  menubar = menubarTools,
  quickSelectionBar = quickbarsTools,
  contextMenuBar = contextMenuBarTools,
  extendedElements = 'svg[*],circle[*],path[*]',
  allowPastingImage = true,
  height = 400,
  toolBar = toolbarOptions,
  disabled,
  autoFocus,
  inline,
  editorAttributes = {},
  ...props
}) {
  const [loading, setLoading] = useState(true);
  // var useDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
  return (
    <div style={{ width: '100%', position: 'relative' }}>
      {loading && (
        <div
          role="status"
          style={{ position: 'absolute', left: '50%', top: '50%', zIndex: '1' }}
        >
          <svg
            aria-hidden="true"
            className="spinner-animation"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>
      )}
      <Editor
        tinymceScriptSrc={`${
          import.meta.env.VITE_APP_NODE_ENV === 'production'
            ? window.location.origin
            : 'http://localhost:8080'
        }/js/tinymce/tinymce.min.js?v=8.0.1`}
        apiKey={null}
        onInit={(evt, editor) => editorRef && (editorRef.current = editor)}
        initialValue={defaultContent && defaultContent}
        init={{
          init_instance_callback: function (editor) {
            const freeTiny = document.querySelector(
              '.tox .tox-notification--in'
            );
            if (freeTiny) freeTiny.style.display = 'none';
            setLoading && setLoading(false);
            autoFocus &&
              setTimeout(() => {
                editor.focus(), 500;
              });
          },
          paste_data_images: allowPastingImage,
          branding: false,
          height: height,
          inline: inline,
          plugins: plugins,
          menubar: menubar,
          toolbar: toolBar,
          toolbar_sticky: true,
          quickbars_selection_toolbar: quickSelectionBar,
          contextmenu: contextMenuBar,
          imagetools_cors_hosts: ['picsum.photos'],
          autosave_ask_before_unload: true,
          autosave_interval: '30s',
          autosave_prefix: '{path}{query}-{id}-',
          autosave_restore_when_empty: false,
          autosave_retention: '2m',
          image_advtab: true,
          extended_valid_elements: extendedElements,
          license_suppression: '1',
          license_key: 'gpl',
          importcss_append: true,
          file_picker_types: 'image media',
          promotion: false,

          images_upload_handler: (blobInfo) => {
            return new Promise((resolve, reject) => {
              if (blobInfo && blobInfo?.blob()?.type && blobInfo?.base64()) {
                resolve(
                  'data:' +
                    blobInfo.blob().type +
                    ';base64,' +
                    blobInfo.base64()
                );
              } else reject('Error while uploading base64 image ', blobInfo);
            });
          },

          image_caption: true,

          noneditable_noneditable_class: 'mceNonEditable',
          toolbar_mode: 'sliding',
          convert_urls: false,
          ...editorAttributes,
        }}
        onBlur={handleOnBlur && handleOnBlur}
        disabled={loading || disabled}
        {...props}
      />
    </div>
  );
}

export default RichTextEditor;
