import React from 'react';
import { Card, Button, Typography, Checkbox } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { WorkExperience } from '@routes/cv-builder/types/types';

const { Text } = Typography;

interface WorkExperienceListItemProps {
  experience: WorkExperience;
  onEdit: () => void;
  onDelete: () => void;
  onToggleInclude: (checked: boolean) => void;
}

const WorkExperienceListItemComponent: React.FC<
  WorkExperienceListItemProps
> = ({ experience, onEdit, onDelete, onToggleInclude }) => {
  return (
    <Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <Text strong>{experience.position}</Text>
          <br />
          <Text>{experience.company}</Text>
          <div style={{ marginTop: 6 }}>
            <Checkbox
              checked={experience.include !== false}
              onChange={(e) => onToggleInclude(e.target.checked)}
            >
              Include in CV
            </Checkbox>
          </div>
        </div>
        <div>
          <Button type="text" onClick={onEdit} icon={<EditOutlined />} />
          <Button
            type="text"
            danger
            onClick={onDelete}
            icon={<DeleteOutlined />}
          />
        </div>
      </div>
    </Card>
  );
};

export const WorkExperienceListItem = React.memo(
  WorkExperienceListItemComponent
);
