import React, { useState } from 'react';
import { motion } from 'framer-motion';

const tables = [
  {
    name: 'users',
    x: 50,
    y: 30,
    color: '#3b82f6',
    fields: [
      { name: 'user_id', type: 'UUID', pk: true },
      { name: 'username', type: 'VARCHAR(30)' },
      { name: 'email', type: 'VARCHAR(255)' },
      { name: 'password_hash', type: 'VARCHAR(255)' },
      { name: 'bio', type: 'TEXT' },
      { name: 'profile_pic_url', type: 'VARCHAR(500)' },
      { name: 'created_at', type: 'TIMESTAMP' },
    ],
  },
  {
    name: 'posts',
    x: 320,
    y: 30,
    color: '#8b5cf6',
    fields: [
      { name: 'post_id', type: 'UUID', pk: true },
      { name: 'user_id', type: 'UUID', fk: true },
      { name: 'caption', type: 'TEXT' },
      { name: 'location', type: 'VARCHAR(100)' },
      { name: 'created_at', type: 'TIMESTAMP' },
      { name: 'like_count', type: 'INT' },
      { name: 'comment_count', type: 'INT' },
    ],
  },
  {
    name: 'media',
    x: 590,
    y: 30,
    color: '#10b981',
    fields: [
      { name: 'media_id', type: 'UUID', pk: true },
      { name: 'post_id', type: 'UUID', fk: true },
      { name: 'media_url', type: 'VARCHAR(500)' },
      { name: 'media_type', type: 'ENUM' },
      { name: 'width', type: 'INT' },
      { name: 'height', type: 'INT' },
      { name: 'order_index', type: 'INT' },
    ],
  },
  {
    name: 'followers',
    x: 50,
    y: 270,
    color: '#f59e0b',
    fields: [
      { name: 'follower_id', type: 'UUID', pk: true },
      { name: 'followee_id', type: 'UUID', pk: true },
      { name: 'created_at', type: 'TIMESTAMP' },
      { name: 'status', type: 'ENUM' },
    ],
  },
  {
    name: 'likes',
    x: 320,
    y: 270,
    color: '#ef4444',
    fields: [
      { name: 'user_id', type: 'UUID', pk: true },
      { name: 'post_id', type: 'UUID', pk: true },
      { name: 'created_at', type: 'TIMESTAMP' },
    ],
  },
  {
    name: 'comments',
    x: 590,
    y: 270,
    color: '#ec4899',
    fields: [
      { name: 'comment_id', type: 'UUID', pk: true },
      { name: 'post_id', type: 'UUID', fk: true },
      { name: 'user_id', type: 'UUID', fk: true },
      { name: 'text', type: 'TEXT' },
      { name: 'created_at', type: 'TIMESTAMP' },
    ],
  },
];

const W = 220;
const ROW_H = 20;
const HEADER_H = 30;

function DatabaseSchema() {
  const [hoveredTable, setHoveredTable] = useState(null);

  return (
    <div className="diagram-container">
      <div className="diagram-container__title">Database Schema Design</div>
      <svg viewBox="0 0 860 500" style={{ width: '100%', height: 'auto' }}>
        {/* Relationships */}
        {[
          { from: 'users', fromField: 'user_id', to: 'posts', toField: 'user_id' },
          { from: 'posts', fromField: 'post_id', to: 'media', toField: 'post_id' },
          { from: 'users', fromField: 'user_id', to: 'followers', toField: 'follower_id' },
          { from: 'posts', fromField: 'post_id', to: 'likes', toField: 'post_id' },
          { from: 'posts', fromField: 'post_id', to: 'comments', toField: 'post_id' },
        ].map((rel, i) => {
          const fromTable = tables.find((t) => t.name === rel.from);
          const toTable = tables.find((t) => t.name === rel.to);
          const fromX = fromTable.x + W;
          const fromY = fromTable.y + HEADER_H + 10;
          const toX = toTable.x;
          const toY = toTable.y + HEADER_H + 10;

          return (
            <motion.path
              key={i}
              d={`M ${fromX} ${fromY} C ${fromX + 30} ${fromY}, ${toX - 30} ${toY}, ${toX} ${toY}`}
              fill="none"
              stroke="#334155"
              strokeWidth={1.5}
              strokeDasharray="4 3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
            />
          );
        })}

        {/* Tables */}
        {tables.map((table, ti) => {
          const isHovered = hoveredTable === table.name;
          const totalH = HEADER_H + table.fields.length * ROW_H + 8;

          return (
            <motion.g
              key={table.name}
              onMouseEnter={() => setHoveredTable(table.name)}
              onMouseLeave={() => setHoveredTable(null)}
              style={{ cursor: 'pointer' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: ti * 0.1 }}
            >
              {/* Table body */}
              <rect
                x={table.x}
                y={table.y}
                width={W}
                height={totalH}
                rx={8}
                fill="#1e293b"
                stroke={isHovered ? table.color : '#334155'}
                strokeWidth={isHovered ? 2 : 1}
              />
              {/* Header */}
              <rect
                x={table.x}
                y={table.y}
                width={W}
                height={HEADER_H}
                rx={8}
                fill={table.color + '22'}
              />
              <rect
                x={table.x}
                y={table.y + HEADER_H - 8}
                width={W}
                height={8}
                fill={table.color + '22'}
              />
              <line
                x1={table.x}
                y1={table.y + HEADER_H}
                x2={table.x + W}
                y2={table.y + HEADER_H}
                stroke={table.color + '44'}
              />
              <text
                x={table.x + 12}
                y={table.y + 20}
                fill={table.color}
                fontSize={12}
                fontWeight={700}
                fontFamily="JetBrains Mono, monospace"
              >
                {table.name}
              </text>

              {/* Fields */}
              {table.fields.map((field, fi) => {
                const fieldY = table.y + HEADER_H + fi * ROW_H + 16;
                return (
                  <g key={field.name}>
                    {field.pk && (
                      <text
                        x={table.x + 10}
                        y={fieldY}
                        fill="#f59e0b"
                        fontSize={8}
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={700}
                      >
                        PK
                      </text>
                    )}
                    {field.fk && !field.pk && (
                      <text
                        x={table.x + 10}
                        y={fieldY}
                        fill="#8b5cf6"
                        fontSize={8}
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={700}
                      >
                        FK
                      </text>
                    )}
                    <text
                      x={table.x + 32}
                      y={fieldY}
                      fill="#cbd5e1"
                      fontSize={10}
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {field.name}
                    </text>
                    <text
                      x={table.x + W - 10}
                      y={fieldY}
                      fill="#64748b"
                      fontSize={9}
                      fontFamily="JetBrains Mono, monospace"
                      textAnchor="end"
                    >
                      {field.type}
                    </text>
                  </g>
                );
              })}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

export default DatabaseSchema;
