import transistorHighlight from '../../C_프로젝트/02_Normal-only Defect Screening/01-1_정상만으로 트랜지스터 불량 하이라이트.md?raw'
import examplesFourTypes from '../../C_프로젝트/02_Normal-only Defect Screening/A_figure/examples_four_types.png'
import recallByType from '../../C_프로젝트/02_Normal-only Defect Screening/A_figure/recall_by_type.png'
import xrayHighlight from '../../C_프로젝트/03_Denoising Versus Classification/02-1_노이즈와 판정 하이라이트.md?raw'
import chatbotReport from '../../C_프로젝트/04_QLoRA Domain Chatbot/QLoRA Domain Chatbot_Report.pdf'
import decisionChart from '../../C_프로젝트/03_Denoising Versus Classification/A_figure/fig1_decision.png'
import pixelChart from '../../C_프로젝트/03_Denoising Versus Classification/A_figure/fig2_pixel.png'
import { parseProjectArticle } from './parseProjectArticle'
import type { ProjectItem } from './types'

const TRANSISTOR_ID = 'normal-only-defect-screening'
const XRAY_ID = 'denoising-versus-classification'
const CHATBOT_ID = 'qlora-domain-chatbot'
const GITHUB_LABEL = 'GitHub'
const REPORT_LABEL = '보고서'
const TRANSISTOR_REPO = 'https://github.com/CodeSensory/Normal-Only-Defect-Screening'
const XRAY_REPO = 'https://github.com/CodeSensory/Denoising-Versus-Classification'

const TRANSISTOR_FIGURES = {
  'examples_four_types.png': examplesFourTypes,
  'recall_by_type.png': recallByType,
}

const XRAY_FIGURES = {
  'fig1_decision.png': decisionChart,
  'fig2_pixel.png': pixelChart,
}

const EMPTY_ORDER = 0

export const highlightProjects: ProjectItem[] = [
  {
    id: TRANSISTOR_ID,
    title: '정상 이미지만으로 트랜지스터 불량을 가려내기',
    period: '2026.09 – 2026.10',
    role: '개인 학습 프로젝트',
    summary:
      '정상 사진만으로 트랜지스터 불량을 걸러 내는지 비교한 검사입니다.\nMVTec AD transistor에서 불량 예시 없이 두 점수를 만들고, 문턱값은 정상 검증으로 고정한 뒤 테스트를 한 번만 보았습니다.',
    stack: ['Python', 'PyTorch'],
    highlights: [
      {
        feature: '정상만으로 문턱값 고정',
        implementation:
          '학습에는 불량 예시와 정답 마스크를 넣지 않았습니다.\n정상 170장으로 오토인코더와 고정 ResNet-18 점수를 만들고, 정상 검증 43장의 95백분위수로 문턱값을 고정한 뒤 테스트 정상 60장과 불량 40장을 한 번만 평가했습니다.',
      },
      {
        feature: '유형마다 놓친 장수',
        implementation:
          '오토인코더는 위치 어긋남 8장, 리드 휨 3장, 리드 절단 0장, 케이스 손상 0장을 맞혔습니다.\nResNet-18은 같은 순서로 8장, 10장, 8장, 9장입니다. 분모는 유형당 10장입니다.',
      },
      {
        feature: '밝기만 바꾼 문턱값',
        implementation:
          '0.7배와 1.3배는 다시 학습하지 않고 문턱값도 유지했습니다.\n오토인코더는 정상 60장 중 56장과 58장의 판정이 바뀌었습니다. ResNet-18은 배율 0.7에서 정상 1장과 불량 1장, 배율 1.3에서 정상 1장과 불량 2장입니다.',
      },
    ],
    article: parseProjectArticle(transistorHighlight, TRANSISTOR_FIGURES),
    featuredOrder: EMPTY_ORDER,
    links: [{ label: GITHUB_LABEL, href: TRANSISTOR_REPO }],
  },
  {
    id: XRAY_ID,
    title: '노이즈를 줄여도 판정이 남는가',
    period: '2026.09 – 2026.10',
    role: '개인 학습 프로젝트',
    summary:
      '합성 노이즈를 줄인 뒤에도 정상과 폐렴 판정이 남는지 보는 실험입니다.\n공개 소아 흉부 X-ray에 노이즈를 합성했고, 분류기와 문턱값은 깨끗한 영상에서만 정했습니다.',
    stack: ['Python', 'PyTorch'],
    highlights: [
      {
        feature: '네 조건, 문턱값 하나',
        implementation:
          '분류기는 깨끗한 학습 영상만 보았고, 노이즈나 복원으로 다시 학습하지 않았습니다.\n문턱값 0.7은 깨끗한 검증에서 골랐고, 깨끗함, 합성 노이즈, 가우시안 필터, 잔차망이 그 값을 같이 씁니다.',
      },
      {
        feature: '정상 영상을 폐렴으로 판정',
        implementation:
          '노이즈와 가우시안 필터는 테스트 624장을 모두 폐렴으로 판정했습니다. 정상 오탐은 234장입니다.\n가우시안 필터는 PSNR을 19.4716에서 29.6843으로 올렸지만, 문턱값 0.7의 판정은 노이즈와 같았습니다.',
      },
      {
        feature: '픽셀 점수와 판정을 분리',
        implementation:
          '잔차망은 PSNR 33.0798로 픽셀 지표가 가장 높았고, 정상 오탐을 234장에서 188장으로 줄였습니다.\nmacro-F1이 가장 높은 조건은 깨끗한 영상이고, 픽셀 점수가 가장 높은 조건은 잔차망입니다.',
      },
    ],
    article: parseProjectArticle(xrayHighlight, XRAY_FIGURES),
    featuredOrder: EMPTY_ORDER,
    links: [{ label: GITHUB_LABEL, href: XRAY_REPO }],
  },
  {
    id: CHATBOT_ID,
    title: '강의 자료로 전공 질문에 답하기',
    period: '2026.04 – 2026.06',
    role: '데이터 수집, 결과 분석, 보고서 작성',
    summary:
      '생성형 AI 강의 자료로 질문과 답변을 만들고, Qwen2.5-1.5B-Instruct를 QLoRA로 학습한 과제입니다.\n같은 개념을 다른 문장으로 물은 600개 중 600개를 통과했습니다. 학습에 사용한 강의 자료 밖 개념에 대한 결과가 아닙니다.',
    stack: ['Python', 'PEFT'],
    highlights: [
      {
        feature: '강의 PDF 8개로 개념 600개',
        implementation:
          '강의 PDF 8개에서 PDF당 75개씩 핵심 질문과 답변 600개를 만들었습니다.\n학습 20,000개는 새 개념이 아니라, 그 600개를 다른 질문 표현으로 늘린 것입니다.',
      },
      {
        feature: '가중치는 고정하고 어댑터만 학습',
        implementation:
          'Qwen2.5-1.5B-Instruct 가중치는 4-bit NF4로 고정하고 LoRA 어댑터만 갱신했습니다.\n손실은 조교 답변 토큰에만 계산했습니다. 핸드폰 앱으로 배포하지는 않았습니다.',
      },
      {
        feature: '배운 개념의 다른 질문',
        implementation:
          '테스트 600개는 같은 개념을 학습에 없던 문장으로 물은 것입니다.\n최종 통과는 600개이고, 외국어 문자 혼입은 0건입니다. 학습에 사용한 강의 자료 밖 개념에 대한 결과가 아닙니다.',
      },
    ],
    featuredOrder: EMPTY_ORDER,
    links: [{ label: REPORT_LABEL, href: chatbotReport }],
  },
]
