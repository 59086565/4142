# 工护云智能预警与数据看板

这是一个静态数据看板网站，可直接部署到 GitHub Pages。

## 本地预览

```bash
python -m http.server 8080
```

访问：

```text
http://127.0.0.1:8080/index.html
```

## GitHub Pages 部署

将以下文件上传到 GitHub 仓库根目录：

- `index.html`
- `styles.css`
- `script.js`
- `.nojekyll`
- `README.md`

然后在 GitHub 仓库中打开：

`Settings -> Pages -> Build and deployment -> Source`

选择：

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/root`

保存后等待 GitHub Pages 构建完成。
