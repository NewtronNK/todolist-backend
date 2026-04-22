import { Controller, Get, Post, Redirect, Query, Param } from '@nestjs/common';

@Controller('tests')
export class TestController {
    @Post()
    create(): string {
        return 'This action adds a new test'
    }

    @Get('docs') // path test/docs
    @Redirect('https://docs.nestjs.com', 302)
    getDocs(@Query('version') version) {
        if (version && version == '5') {
            return { url: 'https//docs.nestjs.com/v5/'};
        }
    }
    findAll(): string {
        return 'This action returns all tests'
    }

    @Get(':id') // path : test/[number]
    findOne(@Param() params: any): string {
        console.log(params.id);
        return `This action returns a #${params.id} test`
    }
}
