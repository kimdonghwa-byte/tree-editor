import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  FolderTree,
  Plus,
  Trash2,
  Pencil,
  ArrowRight,
  FileText,
  Download,
  BarChart3,
  GripVertical,
  FilePlus2,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const STORAGE_PREFIX = 'cascade-tree-editor-doc-';
const STORAGE_CURRENT_DOC_KEY = 'cascade-tree-editor-current-doc-id';

const initialTree = {
  id: 'root',
  name: '분류',
  description: '왼쪽에서 항목을 선택하면 오른쪽에서 설명을 편집할 수 있습니다.',
  children: [
    {
      id: 'metal_mfg',
      name: '금속가공, 뿌리공정 제품',
      description: '금속 가공 및 뿌리공정 관련 제품 분류',
      children: [
        {
          id: 'metal_products',
          name: '금속가공제품',
          description: '금속 가공 제품 상위 분류',
          children: [
            { id: 'metal_doors', name: '금속 문, 창, 셔터 및 관련 제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'structural_metal', name: '구조용 금속 판제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'metal_tanks', name: '금속탱크 및 저장용기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'boilers', name: '산업용 난방보일러 및 증기발생기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'pressed_metal', name: '금속 압형제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'manual_food', name: '수동식 식품 가공기기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'household_metal', name: '가정용 금속제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'tools', name: '공구류', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'bolts', name: '볼트', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'root_process',
          name: '뿌리공정',
          description: '주조, 성형, 용접, 표면처리 등 제조 기반 공정',
          children: [
            { id: 'sand_casting', name: '사형 주조', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'continuous_casting', name: '연속 주조', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'die_casting', name: '다이캐스팅 주조', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'main_molding', name: '주입 성형 금형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'continuous_molding', name: '연신 성형 금형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'special_molding', name: '금속 특수성형 금형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'sheet_forming', name: '박판성형 기술(프레스 성형)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'forging', name: '단조 기술', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'extrusion', name: '압출 기술', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'projection_welding', name: '저항용접(프로젝션 용접)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'friction_welding', name: '특수용접(마찰교반 용접)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'arc_welding', name: '아크 용접', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'electroplating', name: '전해도금', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'physical_surface', name: '물리기상 표면처리(건식표면처리)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'wet_coating', name: '습식코팅(습식표면처리)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'solution_treatment', name: '용체화 열처리(비철특수금속 열처리)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'nitriding', name: '질화 열처리', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'carburizing', name: '국부 열처리', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'complex_heat', name: '복합 열처리', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'joining_forming', name: '가압 성형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'blow_forming', name: '블로우 성형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'press_forming', name: '프레스 성형', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'tool_cutting', name: '공구에 의한 절삭', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'particle_cutting', name: '입자에 의한 절삭', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'electro_energy', name: '전기화학적 에너지(특수 절삭)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'thermal_energy', name: '열적 에너지', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'sla', name: '액조 광경화(SLA 플라스틱 적층)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'ded', name: '에너지 제어 용착(DED 금속 적층)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'pbf', name: '분말베드 용해(PBF 금속 적층)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] }
          ]
        }
      ],
    },
    {
      id: 'nonmetal_materials',
      name: '비금속 소재가공품(식료품, 목재, 가죽, 비금속 광물)',
      description: '식료품, 목재, 비금속 광물 관련 제품 분류',
      children: [
        {
          id: 'food_beverage',
          name: '식료품 및 음료',
          description: '',
          children: [
            { id: 'meat_products', name: '육가공품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'fish_products', name: '수산물 가공품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'fruit_vegetable_products', name: '과실·채소 가공품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'wood_pulp',
          name: '목재 및 펄프 등',
          description: '',
          children: [
            { id: 'corrugated_board', name: '골판지', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'corrugated_box', name: '골판지 상자', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'tissue_paper', name: '화장지', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'nonmetal_mineral',
          name: '비금속광물제품',
          description: '',
          children: [
            { id: 'safety_glass', name: '안전유리', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'tile_ceramic', name: '타일 비내화 요업제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'ready_mixed_concrete', name: '레미콘', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'concrete_pipe', name: '콘크리트 관', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
      ],
    },
    {
      id: 'reaction_process_products',
      name: '반응공정 가공품(화학물질, 플라스틱 및 고무, 섬유 및 의류)',
      description: '화학, 플라스틱, 고무, 섬유 및 의류 관련 제품 분류',
      children: [
        {
          id: 'fiber_clothing',
          name: '섬유 및 의류',
          description: '',
          children: [
            { id: 'natural_chemical_yarn', name: '천연 및 화학섬유사', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'chemical_products',
          name: '화학물질 및 화학제품',
          description: '',
          children: [
            { id: 'other_petroleum_products', name: '기타 석유정제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'industrial_gases', name: '산소, 질소 및 기타 산업용 가스', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'basic_inorganic_chemicals', name: '기타 기초 무기화학물질', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'general_paint', name: '일반용 도료', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'toothpaste_soap_detergent', name: '치약, 비누 및 기타 세제', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'adhesive_gelatin', name: '접착제 및 젤라틴', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'plastic_rubber_products',
          name: '플라스틱 및 고무 제품',
          description: '',
          children: [
            { id: 'plastic_film', name: '플라스틱 필름', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'plastic_sheet_board', name: '플라스틱 시트 및 판', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'plastic_packaging', name: '포장용 플라스틱제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'plastic_transport_assembly', name: '운송 장비 조립용 플라스틱', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'plastic_assembly_except_transport', name: '조립용 플라스틱(운송장비 제외)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'industrial_rubber', name: '산업용 고무제품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
      ],
    },
    {
      id: 'electrical_electronic',
      name: '전기 및 전자제품',
      description: '전기 및 전자제품 관련 분류',
      children: [
        {
          id: 'electrical_models',
          name: '전기 및 전자 제품',
          description: '',
          children: [
            { id: 'measurement_analysis', name: '측정 및 분석기기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'medical_device_1', name: '의료용 기기 ①', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'motor_generator', name: '전동기·발전기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'transformer', name: '변압기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'circuit_switch_protection', name: '전기회로 개폐, 보호 장치', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'circuit_connection', name: '전기회로 접속장치', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'electric_auto_control_parts', name: '전기 자동제어 부분품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'cable', name: '케이블', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'home_electronics_sanitary', name: '기타 가정용 전자기기(융복합 살균건조 수전)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'home_electronics_massage', name: '기타 가정용 전자기기(전동 마사지기)', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
      ],
    },
    {
      id: 'general_industrial_machinery_life',
      name: '일반 및 산업기계 제품 등(기계 및 생활용품)',
      description: '일반 및 산업기계, 생활용품 관련 분류',
      children: [
        {
          id: 'general_industrial_machine_products',
          name: '일반 및 산업기계 제품',
          description: '',
          children: [
            { id: 'roller_bearing', name: '롤러베어링', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'refrigeration_equipment', name: '냉장냉동 장비', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'automotive_parts', name: '자동차 부분품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'internal_combustion_engine', name: '내연기관', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'liquid_pump', name: '액체 펌프', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'tap_valve', name: '탭 및 밸브', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'air_liquid_filter', name: '공기 및 액체 여과기', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
            { id: 'ship_repair_parts', name: '선박 수리 및 부분품', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
        {
          id: 'living_goods',
          name: '생활용품',
          description: '',
          children: [
            { id: 'wood_furniture', name: '목재 가구', description: '', children: [
        {
          id: generateId(),
          name: '공정 정보',
          description: '',
          children: [],
        },
        {
          id: generateId(),
          name: '장비',
          description: '',
          children: [
            {
              id: generateId(),
              name: '제조장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '계측장비',
              description: '',
              children: [],
            },
            {
              id: generateId(),
              name: '기타장비',
              description: '',
              children: [],
            },
          ],
        },
        {
          id: generateId(),
          name: '단위공정 핵심관리 요소',
          description: '',
          children: [
            {
              id: generateId(),
              name: '설비종합효율(OEE)(%)',
              description: '',
              children: [],
            },
          ],
        },
      ] },
          ],
        },
      ],
    },
  ],
};

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID().slice(0, 8);
  }
  return Math.random().toString(36).slice(2, 10);
}

function generateDocumentName() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mi = String(now.getMinutes()).padStart(2, '0');
  return `cascade-tree-${yyyy}${mm}${dd}-${hh}${mi}`;
}

function createInitialDocument() {
  return {
    docId: generateId(),
    docName: generateDocumentName(),
    savedAt: new Date().toISOString(),
    selectedId: 'root',
    expandedIds: getAllIds(initialTree),
    tree: initialTree,
  };
}

function getStorageKey(docId) {
  return `${STORAGE_PREFIX}${docId}`;
}

function getCurrentDocumentFromStorage() {
  try {
    const currentDocId = localStorage.getItem(STORAGE_CURRENT_DOC_KEY);

    if (!currentDocId) {
      const freshDoc = createInitialDocument();
      localStorage.setItem(STORAGE_CURRENT_DOC_KEY, freshDoc.docId);
      localStorage.setItem(getStorageKey(freshDoc.docId), JSON.stringify(freshDoc));
      return freshDoc;
    }

    const saved = localStorage.getItem(getStorageKey(currentDocId));

    if (!saved) {
      const freshDoc = createInitialDocument();
      localStorage.setItem(STORAGE_CURRENT_DOC_KEY, freshDoc.docId);
      localStorage.setItem(getStorageKey(freshDoc.docId), JSON.stringify(freshDoc));
      return freshDoc;
    }

    const parsed = JSON.parse(saved);
    return {
      docId: parsed?.docId || currentDocId,
      docName: parsed?.docName || generateDocumentName(),
      savedAt: parsed?.savedAt || new Date().toISOString(),
      selectedId: parsed?.selectedId || 'root',
      expandedIds: parsed?.expandedIds || getAllIds(parsed?.tree || initialTree),
      tree: parsed?.tree || initialTree,
    };
  } catch (error) {
    console.error('저장된 문서를 불러오지 못했습니다.', error);
    return createInitialDocument();
  }
}

function findNode(node, targetId) {
  if (node.id === targetId) return node;

  for (const child of node.children || []) {
    const found = findNode(child, targetId);
    if (found) return found;
  }

  return null;
}

function updateNode(node, targetId, updater) {
  if (node.id === targetId) {
    return updater(node);
  }

  return {
    ...node,
    children: (node.children || []).map((child) => updateNode(child, targetId, updater)),
  };
}

function removeNode(node, targetId) {
  return {
    ...node,
    children: (node.children || [])
      .filter((child) => child.id !== targetId)
      .map((child) => removeNode(child, targetId)),
  };
}

function getAllIds(node) {
  return [node.id, ...(node.children || []).flatMap((child) => getAllIds(child))];
}

function getLevelCounts(node) {
  const counts = {};

  function walk(current, depth = 1) {
    counts[depth] = (counts[depth] || 0) + 1;

    for (const child of current.children || []) {
      walk(child, depth + 1);
    }
  }

  walk(node, 1);
  return counts;
}

function getNodeLevel(node, targetId, depth = 1) {
  if (node.id === targetId) return depth;

  for (const child of node.children || []) {
    const found = getNodeLevel(child, targetId, depth + 1);
    if (found) return found;
  }

  return null;
}

function extractNode(node, targetId) {
  if (!node.children || node.children.length === 0) {
    return { tree: node, extracted: null };
  }

  let extracted = null;
  const nextChildren = [];

  for (const child of node.children) {
    if (child.id === targetId) {
      extracted = child;
      continue;
    }

    const result = extractNode(child, targetId);
    if (result.extracted) {
      extracted = result.extracted;
    }
    nextChildren.push(result.tree);
  }

  return {
    tree: {
      ...node,
      children: nextChildren,
    },
    extracted,
  };
}

function insertNodeAsChild(node, targetId, movingNode) {
  if (node.id === targetId) {
    return {
      ...node,
      children: [...(node.children || []), movingNode],
    };
  }

  return {
    ...node,
    children: (node.children || []).map((child) => insertNodeAsChild(child, targetId, movingNode)),
  };
}

function isDescendantOrSelf(node, targetId) {
  if (node.id === targetId) return true;
  return (node.children || []).some((child) => isDescendantOrSelf(child, targetId));
}

function moveNodeToTarget(tree, draggedId, targetId) {
  if (draggedId === 'root') {
    return { tree, moved: false, reason: '루트 항목은 이동할 수 없습니다.' };
  }

  if (draggedId === targetId) {
    return { tree, moved: false, reason: '같은 항목으로는 이동할 수 없습니다.' };
  }

  const draggedNode = findNode(tree, draggedId);
  const targetNode = findNode(tree, targetId);

  if (!draggedNode || !targetNode) {
    return { tree, moved: false, reason: '이동 대상을 찾지 못했습니다.' };
  }

  if (isDescendantOrSelf(draggedNode, targetId)) {
    return { tree, moved: false, reason: '자기 자신 또는 자신의 하위 항목으로는 이동할 수 없습니다.' };
  }

  const extractedResult = extractNode(tree, draggedId);

  if (!extractedResult.extracted) {
    return { tree, moved: false, reason: '이동할 항목을 추출하지 못했습니다.' };
  }

  const movedTree = insertNodeAsChild(extractedResult.tree, targetId, extractedResult.extracted);
  return { tree: movedTree, moved: true, reason: '' };
}

function sanitizeFileName(name) {
  return (name || generateDocumentName())
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

async function saveJsonWithPicker(data, suggestedName) {
  const filename = `${sanitizeFileName(suggestedName)}.json`;

  if (typeof window !== 'undefined' && 'showSaveFilePicker' in window) {
    const handle = await window.showSaveFilePicker({
      suggestedName: filename,
      types: [
        {
          description: 'JSON Files',
          accept: {
            'application/json': ['.json'],
          },
        },
      ],
    });

    const writable = await handle.createWritable();
    await writable.write(JSON.stringify(data, null, 2));
    await writable.close();
    return { method: 'file-picker', filename: handle.name || filename };
  }

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return { method: 'download', filename };
}

function TreeRow({
  node,
  level,
  expandedIds,
  onToggle,
  onSelect,
  selectedId,
  draggedId,
  dragOverId,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;
  const isDragged = draggedId === node.id;
  const isDragOver = dragOverId === node.id;

  return (
    <div>
      <button
        draggable={node.id !== 'root'}
        onDragStart={(e) => onDragStart(e, node.id)}
        onDragEnd={onDragEnd}
        onDragOver={(e) => onDragOver(e, node.id)}
        onDrop={(e) => onDrop(e, node.id)}
        onClick={() => onSelect(node.id)}
        className={`w-full flex items-center gap-2 rounded-xl px-3 py-2 text-left transition ${
          isSelected ? 'bg-slate-100 ring-1 ring-slate-300' : 'hover:bg-slate-100'
        } ${isDragOver ? 'ring-2 ring-blue-400 bg-blue-50' : ''} ${isDragged ? 'opacity-50' : ''}`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
      >
        <span className="inline-flex items-center justify-center text-slate-400">
          <GripVertical className="h-4 w-4" />
        </span>

        {hasChildren ? (
          <span
            onClick={(e) => {
              e.stopPropagation();
              onToggle(node.id);
            }}
            className="inline-flex items-center justify-center h-5 w-5 rounded hover:bg-slate-200"
          >
            {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </span>
        ) : (
          <span className="inline-flex items-center justify-center h-5 w-5 text-slate-400">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        )}

        {hasChildren ? (
          <FolderTree className="h-4 w-4 text-slate-500" />
        ) : (
          <FileText className="h-4 w-4 text-slate-400" />
        )}

        <span className="truncate text-sm">{node.name}</span>
      </button>

      {hasChildren && isExpanded && (
        <div>
          {node.children.map((child) => (
            <TreeRow
              key={child.id}
              node={child}
              level={level + 1}
              expandedIds={expandedIds}
              onToggle={onToggle}
              onSelect={onSelect}
              selectedId={selectedId}
              draggedId={draggedId}
              dragOverId={dragOverId}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              onDragOver={onDragOver}
              onDrop={onDrop}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TreeEditorPrototype() {
  const initialDocument = useMemo(() => createInitialDocument(), []);

  const [docId, setDocId] = useState(initialDocument.docId);
  const [docName, setDocName] = useState(initialDocument.docName);
  const [tree, setTree] = useState(initialDocument.tree);
  const [selectedId, setSelectedId] = useState(initialDocument.selectedId);
  const [expandedIds, setExpandedIds] = useState(new Set(initialDocument.expandedIds));
  const [saveMessage, setSaveMessage] = useState('');
  const [autoSaveMessage, setAutoSaveMessage] = useState('');
  const [draggedId, setDraggedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const fileInputRef = useRef(null);

  const selectedNode = useMemo(() => findNode(tree, selectedId), [tree, selectedId]);
  const levelCounts = useMemo(() => getLevelCounts(tree), [tree]);
  const totalNodes = useMemo(
    () => Object.values(levelCounts).reduce((sum, count) => sum + count, 0),
    [levelCounts]
  );
  const currentLevel = useMemo(() => getNodeLevel(tree, selectedId) || 1, [tree, selectedId]);

  useEffect(() => {
    if (!selectedNode) {
      setSelectedId('root');
    }
  }, [selectedNode]);

  useEffect(() => {
    try {
      const payload = {
        docId,
        docName,
        savedAt: new Date().toISOString(),
        selectedId,
        expandedIds: Array.from(expandedIds),
        tree,
      };

      localStorage.setItem(STORAGE_CURRENT_DOC_KEY, docId);
      localStorage.setItem(getStorageKey(docId), JSON.stringify(payload));
      setAutoSaveMessage('현재 문서가 브라우저에 자동 저장되었습니다.');

      const timer = window.setTimeout(() => {
        setAutoSaveMessage('');
      }, 1800);

      return () => window.clearTimeout(timer);
    } catch (error) {
      console.error('트리 데이터를 자동 저장하지 못했습니다.', error);
      setAutoSaveMessage('자동 저장에 실패했습니다.');

      const timer = window.setTimeout(() => {
        setAutoSaveMessage('');
      }, 2500);

      return () => window.clearTimeout(timer);
    }
  }, [docId, docName, tree, selectedId, expandedIds]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addChild = () => {
    const newId = generateId();

    setTree((prev) =>
      updateNode(prev, selectedId, (node) => ({
        ...node,
        children: [
          ...(node.children || []),
          {
            id: newId,
            name: '새 항목',
            description: '',
            children: [],
          },
        ],
      }))
    );

    setExpandedIds((prev) => new Set([...prev, selectedId]));
    setSelectedId(newId);
  };

  const deleteSelected = () => {
    if (selectedId === 'root') return;
    setTree((prev) => removeNode(prev, selectedId));
    setSelectedId('root');
  };

  const updateSelectedField = (field, value) => {
    if (field === 'name' && selectedId === 'root') {
      setDocName(value.trim() || generateDocumentName());
    }

    setTree((prev) =>
      updateNode(prev, selectedId, (node) => ({
        ...node,
        [field]: value,
      }))
    );
  };

  const createNewDocument = () => {
    const nextDoc = createInitialDocument();
    setDocId(nextDoc.docId);
    setDocName(nextDoc.docName);
    setTree(nextDoc.tree);
    setSelectedId(nextDoc.selectedId);
    setExpandedIds(new Set(nextDoc.expandedIds));
    setDraggedId(null);
    setDragOverId(null);
    setAutoSaveMessage('기존 LocalStorage 데이터는 유지한 채 새 문서를 생성했습니다.');

    window.setTimeout(() => {
      setAutoSaveMessage('');
    }, 2500);
  };

  const saveTreeAsJson = async () => {
    try {
      const exportData = {
        docId,
        docName,
        savedAt: new Date().toISOString(),
        summary: {
          totalNodes,
          levelCounts,
        },
        tree,
      };

      const result = await saveJsonWithPicker(exportData, docName || tree.name);

      if (result.method === 'file-picker') {
        setSaveMessage(`저장 위치와 파일 이름을 선택하여 ${result.filename} 파일로 저장했습니다.`);
      } else {
        setSaveMessage(`파일 선택 창을 지원하지 않아 다운로드 방식으로 ${result.filename} 파일을 저장했습니다.`);
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        setSaveMessage('파일 저장이 취소되었습니다.');
      } else {
        console.error('파일 저장에 실패했습니다.', error);
        setSaveMessage('파일 저장 중 오류가 발생했습니다.');
      }
    }

    window.setTimeout(() => {
      setSaveMessage('');
    }, 3000);
  };

  const handleDragStart = (event, nodeId) => {
    setDraggedId(nodeId);
    event.dataTransfer.setData('text/plain', nodeId);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverId(null);
  };

  const handleDragOver = (event, nodeId) => {
    event.preventDefault();
    if (draggedId && draggedId !== nodeId) {
      setDragOverId(nodeId);
    }
  };

  const handleDrop = (event, targetId) => {
  event.preventDefault();
  const sourceId = event.dataTransfer.getData('text/plain') || draggedId;

  setDragOverId(null);
  setDraggedId(null);

  if (!sourceId) return;

  const result = moveNodeToTarget(tree, sourceId, targetId);

  if (!result.moved) {
    setAutoSaveMessage(result.reason);
    window.setTimeout(() => setAutoSaveMessage(''), 2500);
    return;
  }

  setTree(result.tree);
  setExpandedIds((prev) => new Set([...prev, targetId, sourceId]));
  setSelectedId(sourceId);
  setAutoSaveMessage('선택한 항목과 그 하위 트리를 함께 이동했습니다.');
  window.setTimeout(() => setAutoSaveMessage(''), 2200);
};

const handleImportFile = async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);

    const importedTree = parsed?.tree;
    const importedDocName = parsed?.docName || file.name.replace(/\.json$/i, '');
    const importedDocId = parsed?.docId || generateId();

    if (!importedTree || typeof importedTree !== 'object' || !importedTree.id) {
      setAutoSaveMessage('올바른 트리 JSON 파일이 아닙니다.');
      window.setTimeout(() => setAutoSaveMessage(''), 2500);
      event.target.value = '';
      return;
    }

    setDocId(importedDocId);
    setDocName(importedDocName);
    setTree(importedTree);
    setSelectedId(importedTree.id || 'root');
    setExpandedIds(new Set(getAllIds(importedTree)));
    setDraggedId(null);
    setDragOverId(null);
    setSaveMessage('');
    setAutoSaveMessage('JSON 문서를 불러왔습니다.');

    window.setTimeout(() => {
      setAutoSaveMessage('');
    }, 2500);
  } catch (error) {
    console.error('파일 불러오기에 실패했습니다.', error);
    setAutoSaveMessage('JSON 파일을 읽는 중 오류가 발생했습니다.');

    window.setTimeout(() => {
      setAutoSaveMessage('');
    }, 2500);
  } finally {
    event.target.value = '';
  }
};

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">참조모델 수집 시스템</h1>
          <p className="mt-2 text-sm text-slate-600">
            트리 항목을 추가·편집·저장할 수 있고, 드래그 앤 드롭으로 하위 트리 전체를 다른 항목 아래로 이동할 수 있습니다.
          </p>
        </div>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">현재 작업 문서</p>
              <p className="text-base font-semibold text-slate-900">{docName}</p>
              <p className="text-xs text-slate-500">문서 ID: {docId}</p>
            </div>
            <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
              새 문서를 만들면 기존 LocalStorage 문서는 유지되고, 새 문서가 별도로 저장됩니다.
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[420px_1fr]">
          <div className="space-y-6">
            <Card className="rounded-2xl shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-lg">트리 구조</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={addChild} className="rounded-xl">
                      <Plus className="mr-1 h-4 w-4" /> 하위 추가
                    </Button>
                    <Button size="sm" variant="outline" onClick={saveTreeAsJson} className="rounded-xl">
                      <Download className="mr-1 h-4 w-4" /> 파일로 저장
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-xl"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      파일 불러오기
                    </Button>
                    <Button size="sm" variant="outline" onClick={createNewDocument} className="rounded-xl">
                      <FilePlus2 className="mr-1 h-4 w-4" /> 새 문서
                    </Button>
                    <Button size="sm" variant="destructive" onClick={deleteSelected} className="rounded-xl">
                      <Trash2 className="mr-1 h-4 w-4" /> 삭제
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json,application/json"
                      className="hidden"
                      onChange={handleImportFile}
                    />
                  </div>
                </div>
                {saveMessage ? <p className="pt-2 text-sm text-emerald-600">{saveMessage}</p> : null}
                {autoSaveMessage ? <p className="pt-1 text-sm text-blue-600">{autoSaveMessage}</p> : null}
              </CardHeader>

              <CardContent className="space-y-2 max-h-[70vh] overflow-auto">
                <div className="mb-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                  왼쪽 점선 손잡이 아이콘이 있는 항목을 드래그해서 다른 항목 위에 놓으면, 선택한 항목과 그 하위 항목 전체가 함께 이동합니다.
                </div>
                <TreeRow
                  node={tree}
                  level={0}
                  expandedIds={expandedIds}
                  onToggle={toggleExpand}
                  onSelect={setSelectedId}
                  selectedId={selectedId}
                  draggedId={draggedId}
                  dragOverId={dragOverId}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                />
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5" /> 레벨별 항목 수
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="rounded-2xl border bg-slate-50 p-4">
                  <p className="text-sm text-slate-600">전체 항목 수</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-800">{totalNodes}개</p>
                </div>

                <div className="space-y-2">
                  {Object.entries(levelCounts)
                    .sort((a, b) => Number(a[0]) - Number(b[0]))
                    .map(([depth, count]) => (
                      <div
                        key={depth}
                        className="flex items-center justify-between rounded-xl border px-4 py-3 text-sm"
                      >
                        <span className="font-medium text-slate-700">{depth}차 레벨</span>
                        <span className="text-slate-900">{count}개</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">항목 상세 편집</CardTitle>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                현재 문서는 수정할 때마다 LocalStorage에 자동 저장됩니다. 파일 저장 버튼을 누르면 저장 위치와 파일 이름을 선택하는 팝업이 열립니다. 브라우저가 해당 기능을 지원하지 않으면 다운로드 방식으로 저장됩니다.
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">항목 이름</label>
                  <Input
                    value={selectedNode?.name || ''}
                    onChange={(e) => updateSelectedField('name', e.target.value)}
                    placeholder="항목 이름 입력"
                    className="rounded-xl"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">현재 레벨</label>
                  <Input value={`${currentLevel}차`} disabled className="rounded-xl bg-slate-100" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">현재 문서 이름</label>
                <Input
                  value={docName}
                  onChange={(e) => setDocName(e.target.value || generateDocumentName())}
                  placeholder="저장 파일 기본 이름"
                  className="rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">설명</label>
                <Textarea
                  value={selectedNode?.description || ''}
                  onChange={(e) => updateSelectedField('description', e.target.value)}
                  placeholder="이 항목에 대한 설명을 입력하세요."
                  className="min-h-[240px] rounded-2xl"
                />
              </div>

              <div className="rounded-2xl border bg-slate-50 p-4 text-sm text-slate-600">
                <div className="flex items-center gap-2 font-medium text-slate-800">
                  <Pencil className="h-4 w-4" /> 현재 선택 항목 정보
                </div>
                <div className="mt-3 space-y-1">
                  <p>
                    <span className="font-medium">ID:</span> {selectedNode?.id}
                  </p>
                  <p>
                    <span className="font-medium">이름:</span> {selectedNode?.name}
                  </p>
                  <p>
                    <span className="font-medium">하위 항목 수:</span> {selectedNode?.children?.length || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
