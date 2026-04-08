import React, { useMemo, useState } from 'react';
import { ChevronRight, ChevronDown, FolderTree, Plus, Trash2, Pencil, ArrowRight, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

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
  return Math.random().toString(36).slice(2, 10);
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

function TreeRow({ node, level, expandedIds, onToggle, onSelect, selectedId }) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;

  return (
    <div>
      <button
        onClick={() => onSelect(node.id)}
        className={`w-full flex items-center gap-2 rounded-xl px-3 py-2 text-left hover:bg-slate-100 ${isSelected ? 'bg-slate-100 ring-1 ring-slate-300' : ''}`}
        style={{ paddingLeft: `${level * 16 + 12}px` }}
      >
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
        {hasChildren ? <FolderTree className="h-4 w-4 text-slate-500" /> : <FileText className="h-4 w-4 text-slate-400" />}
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
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TreeEditorPrototype() {
  const [tree, setTree] = useState(initialTree);
  const [selectedId, setSelectedId] = useState('root');
  const [expandedIds, setExpandedIds] = useState(new Set(getAllIds(initialTree)));

  const selectedNode = useMemo(() => findNode(tree, selectedId), [tree, selectedId]);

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
            children: [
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
      ],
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
    setTree((prev) =>
      updateNode(prev, selectedId, (node) => ({
        ...node,
        [field]: value,
      }))
    );
  };

  const level = useMemo(() => {
    function walk(node, targetId, depth = 1) {
      if (node.id === targetId) return depth;
      for (const child of node.children || []) {
        const found = walk(child, targetId, depth + 1);
        if (found) return found;
      }
      return null;
    }
    return walk(tree, selectedId) || 1;
  }, [tree, selectedId]);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Cascade Tree Editor Prototype</h1>
          <p className="mt-2 text-sm text-slate-600">
            윈도우 탐색기처럼 왼쪽에는 트리 구조, 오른쪽에는 선택 항목의 이름과 설명을 편집하는 기본 프로토타입입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[420px_1fr]">
          <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-3">
                <CardTitle className="text-lg">트리 구조</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" onClick={addChild} className="rounded-xl">
                    <Plus className="mr-1 h-4 w-4" /> 하위 추가
                  </Button>
                  <Button size="sm" variant="destructive" onClick={deleteSelected} className="rounded-xl">
                    <Trash2 className="mr-1 h-4 w-4" /> 삭제
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2 max-h-[70vh] overflow-auto">
              <TreeRow
                node={tree}
                level={0}
                expandedIds={expandedIds}
                onToggle={toggleExpand}
                onSelect={setSelectedId}
                selectedId={selectedId}
              />
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">항목 상세 편집</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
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
                  <Input value={`${level}차`} disabled className="rounded-xl bg-slate-100" />
                </div>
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
                  <p><span className="font-medium">ID:</span> {selectedNode?.id}</p>
                  <p><span className="font-medium">이름:</span> {selectedNode?.name}</p>
                  <p><span className="font-medium">하위 항목 수:</span> {selectedNode?.children?.length || 0}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
