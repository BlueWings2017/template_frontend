class CommonUtils {
  /*
    @todo   : UUID 생성
    @param  : 
    @return : 
  */
  generateUUID() {
    var dt = new Date().getTime();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
      /[xy]/g,
      function (c) {
        var rnd = Math.random() * 16; //random number in range 0 to 16
        rnd = (dt + rnd) % 16 | 0;
        dt = Math.floor(dt / 16);
        return (c === 'x' ? rnd : (rnd & 0x3) | 0x8).toString(16);
      }
    );
  }

  /*
    @todo   : 정규 표현식을 사용하여 숫자 여부 확인
    @param  : 
    @return : 숫자 또는 공백의 경우 true, 이외 false
  */
  isNumeric(value) {
    const numericRegex = /^[0-9]*$/; // *는 숫자가 0개 이상 있을 수 있음을 의미
    return numericRegex.test(value);
  }

  /*
    @todo   : 객체 생성
    @param  : 
    @return : 
  */
  getNewObject(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /*
    @todo   : parameter 유효성 검사, 날짜 포맷팅
    @param  : date - Date 객체
    @return : String타입 'yyyy-MM-dd' 또는 'Invalid date' 
  */
  formatDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
      return 'Invalid date';
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /*
    @todo   : String으로 입력된 날짜를 Date 객체로 변환
    @param  : String으로 입력된 날짜
    @return : Date 객체 'yyyy-MM-dd' 
  */
  stringToDate(dateString) {
    // 입력값이 문자열인지 확인
    if (typeof dateString !== 'string') {
      return 'Invalid date string';
    }
  
    // 날짜 형식 유효성 검사(YYYY-MM-DD)
    const dateRegex = /^(\d{4})-(\d{2})-(\d{2})$/;
    const match = dateString.match(dateRegex);
  
    if (!match) {
      return 'Invalid date format. Should be YYYY-MM-DD.';
    }
  
    // 입력 문자열에서 년, 월, 일 추출
    const year = parseInt(match[1], 10);
    const month = parseInt(match[2], 10) - 1; // JavaScript의 month는 0부터 시작하므로 -1
    const day = parseInt(match[3], 10);
  
    // Date 객체 생성
    const dateObject = new Date(year, month, day);
  
    // 유효한 날짜인지 검사
    if (isNaN(dateObject.getTime())) {
      return 'Invalid date';
    }
  
    return dateObject;
  }

  /*
    @todo   : 숫자 3자리마다 콤마 표기
    @param  : 
    @return : 
  */
  numberComma(val) {
    return val.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /*
    @todo   : 핸드폰번호 10-11자리 확인
    @param  : 
    @return : true/false
  */
  checkMobilePhone(mobile) {
    if (mobile != null && mobile !== undefined && mobile !== '') {
      mobile = mobile.replace(/-/g, '');
    }
    var mobileRule = /^[0-9]{10,11}$/;
    return mobileRule.test(mobile);
  }

  /*
    @todo   : 전화번호 9-10자리 확인
    @param  : 
    @return : true/false
  */
  checkTelephone(tel) {
    if (tel != null && tel !== undefined && tel !== '') {
      tel = tel.replace(/-/g, '');
    }
    var telephoneRule = /^[0-9]{9,10}$/;
    return telephoneRule.test(tel);
  }

  /*
    @todo   : 한글, 영어로만 이루어진 문자열인지 확인
    @param  : 
    @return : true/false
  */
  checkKrOrEn(text) {
    var koreanOrEnglishRule = /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z]+$/;
    return koreanOrEnglishRule.test(text);
  }

  /*
    @todo   : 한글로만 이루어진 문자열인지 확인
    @param  : 
    @return : true/false
  */
  checkKr(text) {
    var koreanRule = /^[가-힣ㄱ-ㅎㅏ-ㅣ]+$/;
    return koreanRule.test(text);
  }

  /*
    @todo   : 한글, 영어, 숫자로만 이루어진 문자열인지 확인
    @param  : 
    @return : true/false
  */
  checkKrOrEnOrNum(text) {
    var koreanOrEnglishOrNumRule = /^[가-힣ㄱ-ㅎㅏ-ㅣa-zA-Z0-9]+$/;
    return koreanOrEnglishOrNumRule.test(text);
  }

  /*
    @todo   : 문자열이 공백을 포함하지 않고, 적어도 한 문자로 이루어져 있는지 확인
    @param  : 
    @return : true/false
  */
  checkNoSpace(text) {
    var noSpaceRule = /^[^\s]+$/;
    return noSpaceRule.test(text);
  }

  /*
    @todo   : 사업자등록번호 형식 확인
    @param  : 
    @return : true/false
  */
  checkBizRegNumbe(value) {
    var valueMap = value.replace(/-/g, '');

    if (valueMap.length === 10) {
      var multiply = new Array(1, 3, 7, 1, 3, 7, 1, 3, 5);
      var checkSum = 0;
      for (var i = 0; i < multiply.length; ++i) {
        checkSum += multiply[i] * valueMap[i];
      }
      checkSum += parseInt((multiply[8] * valueMap[8]) / 10, 10);
      return Math.floor(valueMap[9]) === (10 - (checkSum % 10)) % 10;
    }
    return false;
  }

  /*
    @todo   : 확장자가 이미지 파일인지 확인
    @param  : 
    @return : true/false
  */
  validateImageFile(fileName) {
    var idxDot = fileName.lastIndexOf('.') + 1;
    var extFile = fileName.substr(idxDot, fileName.length).toLowerCase();
    if (extFile == 'jpg' || extFile == 'jpeg' || extFile == 'png') {
      return true;
    } else {
      return false;
    }
  }

  /*
    @todo   : 핸드폰번호 10-11자리 하이픈 추가
    @param  : 
    @return : 
  */
  addHyphenToMobile(mobile) {
    if (mobile === null || mobile === undefined || mobile === '') {
      return '';
    } else {
      mobile = mobile.replace(/(\d{3})(\d{3,4})(\d{4})/, '$1-$2-$3');
      return mobile;
    }
  }

  /*
    @todo   : 전화번호 9-10자리 하이픈 추가
    @param  : 
    @return : 
  */
  addHyphenToTel(tel) {
    if (tel === null || tel === undefined || tel === '') {
      return '';
    } else {
      if (tel.length === 10 && tel.startsWith('02')) {
        tel = tel.replace(/(\d{2})(\d{4})(\d{4})/, '$1-$2-$3');
      } else {
        tel = tel.replace(/(\d{2,3})(\d{3,4})(\d{4})/, '$1-$2-$3');
      }
      return tel;
    }
  }

  /*
    @todo   : 핸드폰번호 10-11자리 중간 마스킹 처리
    @param  : 
    @return : 
  */
  maskMobilePhone(phoneNumber) {
    if (phoneNumber === null || phoneNumber === undefined || phoneNumber === '') {
      return '';
    } else {
      // 하이픈을 포함한 경우
      if (phoneNumber.includes('-')) {
        // 정규 표현식을 사용하여 가운데 자리를 마스킹 처리
        phoneNumber = phoneNumber.replace(/(\d{3})-(\d{4})-(\d{4})/, '$1-****-$3');
      } else {
        // 하이픈이 없는 경우, 일반적인 숫자만 있는 경우를 가정하여 처리
        phoneNumber = phoneNumber.replace(/(\d{3})(\d{4})(\d{4})/, '$1-****-$3');
      }
      return phoneNumber;
    }
  }

  /*
    @todo   : 현재 시간 이후의 날짜인지를 판별
    @param  : 
    @return : true/false
  */
  isFuture(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // 오늘 날짜를 yyyy-mm-dd 00:00:00으로 설정
    const date = new Date(dateStr);
    if (date.getTime() >= today.getTime()) {
      return true;
    } else {
      return false;
    }
  }

  /* 
    @todo : 객체 배열에서 A속성의 값이 일치하는 요소의 B속성 값 가져오기
    @param : array : 객체 배열 , 
            a : 기준 속성 명,
            aVal : a속성 값,
            b : 값을 가져올 속성 명
    @return : 객체 배열에서 a속성의 값이 aval과 일치하는 요소의 b속성 값
  */
  findValueById(array, a, aval, b) {
    let el = array.find(el => el[a] === aval);
    return el ? el[b] : undefined;
  }  

  /*
    @todo   : localStorage에 데이터 저장
    @param  : 
    @return : 
  */
  localSet(key, value) {
    try {
      const stringValue = JSON.stringify(value);
      localStorage.setItem(key, stringValue);
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }

  /*
    @todo   : localStorage에서 데이터 가져오기
    @param  : 
    @return : 
  */
  localGet(key) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    } catch (e) {
      console.error('Error getting data from localStorage', e);
      return null;
    }
  }

  /*
    @todo   : localStorage에서 데이터 제거하기
    @param  : 
    @return : 
  */
  localRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Error removing data from localStorage', e);
    }
  }

  /*
    @todo   : localStorage 비우기
    @param  : 
    @return : 
  */
  localClear() {
    try {
      localStorage.clear();
    } catch (e) {
      console.error('Error clearing localStorage', e);
    }
  }

  resizeLastBoxH() {
    //stack-clomun + data-boxs 구조인 경우 처리
    const contents = $('.contents-area').children('.contents');
    if (contents.children('.stack-column').children('.data-boxs').length > 0) {
      const dataBoxs = contents
        .children('.stack-column')
        .children('.data-boxs');
      const stackColumnGap = parseInt(
        contents.children('.stack-column').css('gap').replace('px', '')
      );
      let boxHeight = contents.height();

      //타이틀 영역이 있는 경우
      const contentsTitle = contents.children('.content-title');
      if (contentsTitle.length > 0) {
        let titleHeight = contentsTitle.height();

        //padding-top
        if (
          contentsTitle.css('padding-top') &&
          $.isNumeric(contentsTitle.css('padding-top').replace('px', ''))
        ) {
          titleHeight += parseInt(
            contentsTitle.css('padding-top').replace('px', '')
          );
        }
        //padding-bottom
        if (
          contentsTitle.css('padding-bottom') &&
          $.isNumeric(contentsTitle.css('padding-bottom').replace('px', ''))
        ) {
          titleHeight += parseInt(
            contentsTitle.css('padding-bottom').replace('px', '')
          );
        }
        //margin-top
        if (
          contentsTitle.css('margin-top') &&
          $.isNumeric(contentsTitle.css('margin-top').replace('px', ''))
        ) {
          titleHeight += parseInt(
            contentsTitle.css('margin-top').replace('px', '')
          );
        }
        //margin-bottom
        if (
          contentsTitle.css('margin-bottom') &&
          $.isNumeric(contentsTitle.css('margin-bottom').replace('px', ''))
        ) {
          titleHeight += parseInt(
            contentsTitle.css('margin-bottom').replace('px', '')
          );
        }

        boxHeight -= titleHeight;
      }

      dataBoxs.each(function (idx, dataBox) {
        if (idx < dataBoxs.length - 1) {
          boxHeight -= dataBox.offsetHeight;
        }
      });

      if (stackColumnGap !== 'NaN') {
        boxHeight -= stackColumnGap * dataBoxs.length;
      }

      $(dataBoxs[dataBoxs.length - 1]).css('min-height', boxHeight + 'px');
    }
  }
}

export default new CommonUtils();
