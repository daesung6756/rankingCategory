'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'

interface AdminUserSearchProps {
  onSearch: (query: { 
    isActive?: string
    searchField?: string
    searchValue?: string
  }) => void
}

export default function AdminUserSearch({ onSearch }: AdminUserSearchProps) {
  const [isActive, setIsActive] = useState('')
  const [searchField, setSearchField] = useState('username')
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = () => {
    const query: any = {}
    
    // Active status filter
    if (isActive) {
      query.isActive = isActive
    }
    
    // Search by field
    if (searchValue.trim()) {
      query.searchField = searchField
      query.searchValue = searchValue.trim()
    }
    
    onSearch(query)
  }

  const handleReset = () => {
    setIsActive('')
    setSearchField('username')
    setSearchValue('')
    onSearch({})
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6" dev-tools-id="AdminUserSearch">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">사용자 검색</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Active Status Dropdown */}
        <Select
          label="상태"
          value={isActive}
          onChange={(e) => setIsActive(e.target.value)}
        >
          <option value="">전체</option>
          <option value="true">활동</option>
          <option value="false">정지</option>
        </Select>

        {/* Search Field Dropdown */}
        <Select
          label="검색 필드"
          value={searchField}
          onChange={(e) => setSearchField(e.target.value)}
        >
          <option value="username">이름</option>
          <option value="email">이메일</option>
          <option value="displayName">필명</option>
        </Select>

        {/* Search Input */}
        <Input
          label="검색어"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="검색어 입력"
        />
      </div>

      <div className="flex space-x-3">
        <Button
          onClick={handleSearch}
          variant="primary"
        >
          검색
        </Button>
        <Button
          onClick={handleReset}
          variant="secondary"
        >
          초기화
        </Button>
      </div>
    </div>
  )
}
