export const diagrams = {
  ko: {
    rooms: {
      title: '프로젝트 대화방 구조',
      lead: '프로젝트 총괄방',
      leadDetail: '전체 방향·설계·진행 상황 관리',
      teams: ['GUI 개발방', '기능 개발방', '시퀀스 설계방', '코드 검수방', '디버깅방', '문서 관리방']
    },
    review: {
      title: '제작과 독립 검수 흐름',
      steps: ['제작', '독립 검수', '수정·보완'],
      outcome: '사람이 최종 판단'
    },
    workflow: {
      title: '작업 엔진 만드는 순서',
      steps: ['좋은 결과물 모으기', '공통 패턴과 성공 요인 분석하기', '작업 규칙과 평가 기준 뽑기', '재사용할 작업 엔진 만들기', '다른 AI에 적용하고 검증하기']
    }
  },
  en: {
    rooms: {
      title: 'Project chat structure',
      lead: 'Project coordination chat',
      leadDetail: 'Manage direction, design, and progress',
      teams: ['GUI development', 'Feature development', 'Sequence design', 'Code review', 'Debugging', 'Documentation']
    },
    review: {
      title: 'Production and independent review',
      steps: ['Produce', 'Review independently', 'Revise and improve'],
      outcome: 'A person makes the final decision'
    },
    workflow: {
      title: 'Building a reusable workflow',
      steps: ['Collect strong examples', 'Find common patterns and factors behind their success', 'Extract working rules and evaluation criteria', 'Build a reusable workflow', 'Apply and test it with another AI']
    }
  },
  ja: {
    rooms: {
      title: 'プロジェクトのチャット構成',
      lead: 'プロジェクト統括チャット',
      leadDetail: '全体方針・設計・進捗を管理',
      teams: ['GUI開発', '機能開発', 'シーケンス設計', 'コードレビュー', 'デバッグ', '文書管理']
    },
    review: {
      title: '制作と独立したレビューの流れ',
      steps: ['制作', '独立したレビュー', '修正・改善'],
      outcome: '人が最終判断する'
    },
    workflow: {
      title: '再利用できる作業手順の作り方',
      steps: ['良い成果物を集める', '共通パターンと成功要因を分析する', '作業ルールと評価基準を抽出する', '再利用できる作業手順にまとめる', '別のAIで適用し、検証する']
    }
  },
  'zh-CN': {
    rooms: {
      title: '项目对话结构',
      lead: '项目统筹对话',
      leadDetail: '管理整体方向、设计和进度',
      teams: ['界面开发', '功能开发', '流程设计', '代码审查', '调试', '文档管理']
    },
    review: {
      title: '制作与独立审查流程',
      steps: ['制作', '独立审查', '修改与完善'],
      outcome: '由人作出最终判断'
    },
    workflow: {
      title: '建立可复用的工作流程',
      steps: ['收集优秀成果', '分析共通模式与成功因素', '提炼工作规则和评估标准', '建立可复用的工作流程', '在其他 AI 中应用并验证']
    }
  }
};
