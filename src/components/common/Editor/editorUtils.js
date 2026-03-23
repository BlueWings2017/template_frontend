import { EditorUtils } from '@progress/kendo-vue-editor';

export const insertImageFiles = ({
  view,
  files,
  nodeType,
  position,
  attrs = {},
}) => {
  if (EditorUtils.canInsert(view.state, nodeType)) {
    files.forEach(file => {
      let reader = new FileReader();
      reader.onload = function (e) {
        console.log(nodeType.attrs.src);

        const image = nodeType.createAndFill({
          ...attrs,
          src: e.target.result,
        });
        if (position) {
          view.dispatch(view.state.tr.insert(position.pos, image));
        } else {
          EditorUtils.insertNode(view, image, true);
        }
      };
      reader.readAsDataURL(file);
    });
  }
};
