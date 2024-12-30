const changeColor = document.querySelectorAll('.borderColor');
// for (let i = 0; i < changeColor.length; i++) {
//   changeColor[i].addEventListener("click", function () {
//     changeColor[i].style.border = "1px solid #C66EFE";
//     changeColor[i].style.color = "#C66EFE";
//     changeColor[i].style.fontWeight = 500;
//   });
// }
// // 문제4) 클릭하면 다른거 선택 안되게 해야함
changeColor.forEach((input) => {
    input.addEventListener('click', function () {
        // 모든 input 태그의 스타일 초기화
        changeColor.forEach((item) => {
            item.style.border = '1px solid #ccc'; // 초기 상태의 테두리 색상
            item.style.color = '#000'; // 초기 상태의 텍스트 색상
            item.style.fontWeight = 'normal'; // 초기 상태의 글씨 굵기
        });

        // 클릭된 요소에 스타일 적용
        this.style.border = '1px solid #C66EFE';
        this.style.color = '#C66EFE';
        this.style.fontWeight = '500';
    });
});

for (let i = 0; i < changeColor.length; i++) {
    changeColor[i].addEventListener('click', function () {
        if (changeColor[i] == this) {
            changeColor[i].style.border = '1px solid #C66EFE';
            changeColor[i].style.color = '#C66EFE';
            changeColor[i].style.fontWeight = 500;
        } else {
            changeColor[i].addEventListener('click', function () {
                changeColor[i].style.backgroundColor = red;
            });
        }
    });
}
inputFile.addEventListener('change', function () {
    const file = this.files[0];
    console.log(file);

    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();

        reader.onload = function (e) {
            console.log(e);

            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('이미지 파일만 업로드할 수 있습니다.');
    }
});

// function changeOne() {
//   if (chan == true) {
//     btn2.disabled = true;
//     btn3.disabled = true;
//   } else if (btn2.clicked == true) {
//     btn1.disabled = true;
//     btn3.disabled = true;
//   }
// }
// function changeOne() {
//   if (btn1.clicked == true) {
//     btn2.disabled = true;
//     btn3.disabled = true;
//   } else if (btn2.clicked == true) {
//     btn1.disabled = true;
//     btn3.disabled = true;
//   }
// }
