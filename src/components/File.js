import { useState,useEffect } from "react";
export const File = ({ folder }) => {
  const [isOpen, setIsOpen] = useState({});
  const [data, setData] = useState(folder);
  const handleAdd = (id,title) => {
    const name = prompt("Enter name");
    if (!name) return;

    const newId = crypto.randomUUID();
    setData((prev) => addNode(name, newId, prev, id));
    setIsOpen((prev) => ({
      ...prev,
      [title]: true,
    }));
  };
  const handleDel = (id)=>{
    setData((prev)=>removeNode(prev,id));
  }
  const removeNode=(prev,id)=>{
    return prev.filter((file)=>file.id!=id);
  }

  const addNode = (name, newId, nodes, id) => {
    return nodes.map((file) => {
      if (file.id === id) {
        return {
          ...file,
          folder: [
            ...(file.folder || []),
            { id: newId, title: name, folder: [] },
          ],
        };
      }
      if (file.folder) {
        return {
          ...file,
          folder: addNode(name, newId, file.folder, id),
        };
      }
      return file;
    });
  };
  useEffect(()=>{
    setData(folder);
  },[folder])
  return (
    <div>
      {data.map((file) => (
        <div className="head" key={file.id}>
          {file?.folder && (
            <span
              onClick={() =>
                setIsOpen((prev) => ({
                  ...prev,
                  [file.title]: !prev[file.title],
                }))
              }
            >
              {isOpen[file.title] ? "-" : "+"}
            </span>
          )}
          <span>{file.title}</span>
          {file?.folder && (
            <span>
              <button onClick={() => handleAdd(file.id,file.title)}>Add</button>
              <button onClick={() => handleDel(file.id)}>Delete</button>
            </span>
          )}
          {file?.folder && isOpen[file.title] && (
            <div className="child">
              <File folder={file.folder} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
