import { Test, TestingModule } from '@nestjs/testing';
import { FindReportsByMcpNameUseCase } from './find-reports-by-mcp-name.use-case';
import { VALIDATION_REPORT_REPOSITORY_TOKEN } from '@domain/validation-report/validation-report-repository.token';

describe('FindReportsByMcpNameUseCase', () => {
  let useCase: FindReportsByMcpNameUseCase;
  const mockRepository = { findByMcpName: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindReportsByMcpNameUseCase,
        { provide: VALIDATION_REPORT_REPOSITORY_TOKEN, useValue: mockRepository },
      ],
    }).compile();

    useCase = module.get(FindReportsByMcpNameUseCase);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should call repository.findByMcpName with correct params', async () => {
    mockRepository.findByMcpName.mockResolvedValue({ data: [], total: 0, page: 1, limit: 20 });

    await useCase.execute({ mcpName: 'mcp-docs', page: 1, limit: 20 });

    expect(mockRepository.findByMcpName).toHaveBeenCalledWith('mcp-docs', { page: 1, limit: 20 });
  });
});
