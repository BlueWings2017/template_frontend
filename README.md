# frontend

# 폴더별 파일 명명규칙

pages 폴더 > 화면url과 동일하게 설정
services 폴더 > sampleService
store 폴더 > sampleStore ()

- 화면에 종속된 store인 경우 화면URL + Store로 지정한다.
  그 외 > 첫글자 소문자

예) 로그인 화면(/login)

- pages 파일: login.vue
- service 파일: loginService.js
- store 파일: loginStore.js

## Project setup

```
npm install
```

### Compiles and hot-reloads for development

```
npm run serve
```

### Compiles and minifies for production

```
npm run build
```

### Lints and fixes files

```
npm run lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).
